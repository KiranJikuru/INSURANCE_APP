import http from "node:http";
import nodemailer from "nodemailer";
import dotenv from "dotenv";
import { fileURLToPath } from "node:url";

const serverEnvPath = fileURLToPath(new URL("./.env", import.meta.url));
dotenv.config({ path: serverEnvPath });
dotenv.config();

const port = Number(process.env.PORT || 8787);

const recentNotifications = new Map();
const NOTIFY_COOLDOWN_MS = Number(process.env.NOTIFY_COOLDOWN_MS || 60_000);
const MAX_NOTIFICATIONS_PER_WINDOW = Number(process.env.MAX_NOTIFICATIONS_PER_WINDOW || 5);
const WINDOW_MS = Number(process.env.NOTIFY_WINDOW_MS || 10 * 60_000);

let globalWindowStart = Date.now();
let globalCount = 0;
const GLOBAL_MAX_PER_WINDOW = Number(process.env.GLOBAL_MAX_NOTIFICATIONS_PER_WINDOW || 20);

function sendJson(res, statusCode, payload) {
  res.statusCode = statusCode;
  res.setHeader("Content-Type", "application/json");
  res.end(JSON.stringify(payload));
}

function setCors(res) {
  res.setHeader("Access-Control-Allow-Origin", process.env.CORS_ORIGIN || "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
}

function readJson(req) {
  return new Promise((resolve, reject) => {
    let body = "";
    req.on("data", (chunk) => {
      body += chunk;
      if (body.length > 1_000_000) {
        reject(new Error("Payload too large"));
        req.destroy();
      }
    });
    req.on("end", () => {
      if (!body) return resolve({});
      try {
        resolve(JSON.parse(body));
      } catch {
        reject(new Error("Invalid JSON"));
      }
    });
    req.on("error", reject);
  });
}

function createTransporter() {
  if (process.env.SENDGRID_API_KEY) {
    return nodemailer.createTransport({
      host: "smtp.sendgrid.net",
      port: 587,
      auth: {
        user: "apikey",
        pass: process.env.SENDGRID_API_KEY,
      },
    });
  }

  if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
    return nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 587),
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });
  }

  throw new Error("Missing email configuration");
}

function now() {
  return Date.now();
}

function getNotifyKey({ role, email }) {
  return `${String(role || "").toLowerCase()}::${String(email || "").toLowerCase()}`;
}

function checkThrottle(key) {
  const t = now();

  if (t - globalWindowStart > WINDOW_MS) {
    globalWindowStart = t;
    globalCount = 0;
  }
  if (globalCount >= GLOBAL_MAX_PER_WINDOW) {
    return { allowed: false, reason: "global_window_limit" };
  }

  const entry = recentNotifications.get(key);
  if (!entry) {
    recentNotifications.set(key, { lastAt: t, windowStart: t, count: 1 });
    globalCount += 1;
    return { allowed: true };
  }

  if (t - entry.windowStart > WINDOW_MS) {
    entry.windowStart = t;
    entry.count = 0;
  }

  if (t - entry.lastAt < NOTIFY_COOLDOWN_MS) {
    entry.lastAt = t;
    entry.count += 1;
    return { allowed: false, reason: "cooldown" };
  }

  if (entry.count >= MAX_NOTIFICATIONS_PER_WINDOW) {
    entry.lastAt = t;
    return { allowed: false, reason: "window_limit" };
  }

  entry.lastAt = t;
  entry.count += 1;
  globalCount += 1;
  return { allowed: true };
}

function isRateLimitError(err) {
  const msg = String(err?.message || "").toLowerCase();
  const resp = String(err?.response || "").toLowerCase();
  const command = String(err?.command || "").toLowerCase();
  const code = String(err?.code || "").toLowerCase();
  const responseCode = Number(err?.responseCode);
  return (
    msg.includes("rate") ||
    msg.includes("too many") ||
    msg.includes("quota") ||
    msg.includes("limit") ||
    resp.includes("rate") ||
    resp.includes("too many") ||
    resp.includes("quota") ||
    command.includes("auth") ||
    code.includes("rate") ||
    responseCode === 429
  );
}

const server = http.createServer(async (req, res) => {
  setCors(res);

  if (req.method === "OPTIONS") {
    res.statusCode = 204;
    res.end();
    return;
  }

  if (req.method === "GET" && req.url === "/") {
    sendJson(res, 200, { status: "ok" });
    return;
  }

  if (req.url === "/notify_manager" && req.method !== "POST") {
    sendJson(res, 405, { status: "error", message: "Use POST /notify_manager" });
    return;
  }

  if (req.method !== "POST" || req.url !== "/notify_manager") {
    sendJson(res, 404, { status: "error", message: "Not found" });
    return;
  }

  try {
    const { name, email, role, advisor_id } = await readJson(req);

    if (!name || !email || !role) {
      sendJson(res, 400, { status: "error", message: "name, email, role are required" });
      return;
    }

    const notifyKey = getNotifyKey({ role, email });
    const throttle = checkThrottle(notifyKey);
    if (!throttle.allowed) {
      sendJson(res, 202, {
        status: "skipped",
        message: "Notification throttled to avoid rate limits. Signup still succeeded.",
        reason: throttle.reason,
      });
      return;
    }

    if (String(process.env.DISABLE_EMAIL || "").toLowerCase() === "true") {
      sendJson(res, 202, {
        status: "disabled",
        message: "Email sending disabled on server. Signup still succeeded.",
      });
      return;
    }

    const toEmail = process.env.MANAGER_EMAIL;
    if (!toEmail) {
      sendJson(res, 500, { status: "error", message: "MANAGER_EMAIL is not configured" });
      return;
    }

    let subject = "";
    let text = "";
    if (role === "agency") {
      subject = "New Agency Signup Approval Needed";
      text = `A new agency has signed up.\n\nName: ${name}\nEmail: ${email}\nPlease approve this agency in the dashboard.`;
    } else if (role === "advisor") {
      subject = "New Advisor Signup Approval Needed";
      text = `A new advisor has signed up.\n\nName: ${name}\nEmail: ${email}\nPlease approve this advisor in the dashboard.`;
    } else if (role === "customer") {
      subject = "New Customer Signup Approval Needed";
      text = `A new customer has signed up.\n\nName: ${name}\nEmail: ${email}\nAssigned Advisor ID: ${advisor_id}\nPlease approve this customer in the dashboard.`;
    } else {
      subject = `New ${role} Signup`;
      text = `A new user has signed up.\n\nName: ${name}\nEmail: ${email}\nRole: ${role}`;
    }

    const transporter = createTransporter();
    try {
      await transporter.sendMail({
        from: process.env.MAIL_FROM || "Insurance System <no-reply@yourdomain.com>",
        to: toEmail,
        subject,
        text,
      });

      sendJson(res, 200, { status: "success" });
    } catch (mailErr) {
      if (isRateLimitError(mailErr)) {
        sendJson(res, 202, {
          status: "queued",
          message: "Email provider rate limit exceeded. Will retry later. Signup still succeeded.",
        });
        return;
      }
      throw mailErr;
    }
  } catch (err) {
    console.error("Email send error:", err);
    sendJson(res, 500, { status: "error", message: err?.message || "Unknown error" });
  }
});

server.listen(port, () => {
  console.log(`Server listening on http://localhost:${port}`);
});