// functions/notify_manager/index.ts
import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config(); // Load .env variables

// Edge function handler
export async function handler(req: any, res: any) {
  try {
    const { agency_name, agency_email } = req.body;

    if (!agency_name || !agency_email) {
      return res
        .status(400)
        .json({ status: "error", message: "Agency name and email required" });
    }

    // SMTP transporter
    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com", // Gmail SMTP
      port: 587,
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    // Send email to manager
    await transporter.sendMail({
      from: `"Agency System" <${process.env.SMTP_USER}>`,
      to: process.env.MANAGER_EMAIL,
      subject: "New Agency Signup Approval Needed",
      text: `A new agency has signed up.\n\nName: ${agency_name}\nEmail: ${agency_email}\nPlease approve this agency in the dashboard.`,
    });

    return res.status(200).json({ status: "success" });
  } catch (err: unknown) {
    console.error("Error sending email:", err);
    const message = err instanceof Error ? err.message : "Unknown error occurred";
    return res.status(500).json({ status: "error", message });
  }
}