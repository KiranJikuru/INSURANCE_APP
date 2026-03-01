import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Landing.css";

export default function Landing({ initialSection = "home" }) {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const rootRef = useRef(null);

  const sections = useMemo(
    () => [
      { id: "home", label: "Home" },
      { id: "about", label: "About" },
      { id: "services", label: "Services" },
      { id: "customers", label: "Customers" },
      { id: "contact", label: "Contact" },
    ],
    []
  );

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  useEffect(() => {
    const target = initialSection || "home";
    const handle = window.setTimeout(() => scrollToSection(target), 0);
    return () => window.clearTimeout(handle);
  }, [initialSection]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const items = Array.from(root.querySelectorAll("[data-reveal]"));
    if (items.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("is-visible");
        });
      },
      { threshold: 0.18 }
    );

    items.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleFormChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    setFormData({ name: "", email: "", message: "" });
    alert("Thanks! We'll contact you shortly.");
  };

  return (
    <div ref={rootRef} className="landing">
      <div className="landing-shell">
        <section id="home" className="landing-section landing-hero">
          <div className="landing-container">
            <div className="landing-hero-inner">
              <div className="landing-hero-content landing-surface" data-reveal>
                <p className="landing-eyebrow">INSUREFLOW</p>
                <h1 className="landing-title">
                  <span className="landing-title-strong">New-age insurance</span> for
                  <br />
                  everyday life.
                </h1>
                <p className="landing-subtitle">Instant quotes | Paperless policies | No-friction claims</p>
                <div className="landing-cta-row">
                  <button className="landing-btn landing-btn-primary landing-btn-dark" onClick={() => navigate("/login?role=customer")}>
                    Get a quote
                  </button>
                </div>
              </div>

              <div className="landing-hero-art" aria-hidden="true" data-reveal>
                <svg className="iso-scene" viewBox="0 0 860 540" role="presentation" aria-hidden="true">
                  <defs>
                    <linearGradient id="isoBg" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0" stopColor="#f7fbff" />
                      <stop offset="1" stopColor="#eef2ff" />
                    </linearGradient>
                    <linearGradient id="isoRoute" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0" stopColor="#3b82f6" />
                      <stop offset="1" stopColor="#14b8a6" />
                    </linearGradient>
                    <filter id="softShadow" x="-30%" y="-30%" width="160%" height="160%">
                      <feDropShadow dx="0" dy="12" stdDeviation="14" floodColor="#0b1220" floodOpacity="0.16" />
                    </filter>
                  </defs>

                  <rect x="0" y="0" width="860" height="540" rx="26" fill="url(#isoBg)" />

                  <g filter="url(#softShadow)">
                    <path d="M160 340 L330 255 L540 320 L370 405 Z" fill="#ffffff" opacity="0.92" />
                    <path d="M330 255 L330 290 L370 405 L370 370 Z" fill="#e9efff" opacity="0.95" />
                    <path d="M160 340 L160 375 L370 440 L370 405 Z" fill="#f2f6ff" opacity="0.95" />
                  </g>

                  <g className="iso-tile" filter="url(#softShadow)">
                    <path d="M520 190 L700 120 L820 180 L640 250 Z" fill="#ffffff" opacity="0.92" />
                    <path d="M700 120 L700 150 L640 250 L640 220 Z" fill="#e9efff" opacity="0.95" />
                    <path d="M520 190 L520 220 L640 280 L640 250 Z" fill="#f2f6ff" opacity="0.95" />
                  </g>

                  <g className="iso-building" filter="url(#softShadow)">
                    <path d="M380 150 L470 105 L570 165 L480 210 Z" fill="#ffffff" />
                    <path d="M470 105 L470 255 L480 260 L480 210 Z" fill="#e8efff" />
                    <path d="M380 150 L380 300 L480 355 L480 210 Z" fill="#f4f7ff" />
                    <rect x="418" y="205" width="26" height="18" rx="3" fill="#3b82f6" opacity="0.18" />
                    <rect x="458" y="228" width="26" height="18" rx="3" fill="#14b8a6" opacity="0.18" />
                    <rect x="418" y="252" width="26" height="18" rx="3" fill="#3b82f6" opacity="0.16" />
                    <rect x="458" y="276" width="26" height="18" rx="3" fill="#14b8a6" opacity="0.16" />
                  </g>

                  <path
                    className="iso-route"
                    d="M210 340 C310 285, 360 260, 455 250 C560 240, 640 190, 710 155"
                    fill="none"
                    stroke="url(#isoRoute)"
                    strokeWidth="6"
                    strokeLinecap="round"
                  />

                  <g className="iso-node" filter="url(#softShadow)">
                    <circle cx="210" cy="340" r="12" fill="#3b82f6" opacity="0.18" />
                    <circle cx="210" cy="340" r="7" fill="#3b82f6" />
                  </g>
                  <g className="iso-node" filter="url(#softShadow)">
                    <circle cx="455" cy="250" r="12" fill="#14b8a6" opacity="0.18" />
                    <circle cx="455" cy="250" r="7" fill="#14b8a6" />
                  </g>
                  <g className="iso-node" filter="url(#softShadow)">
                    <circle cx="710" cy="155" r="12" fill="#3b82f6" opacity="0.18" />
                    <circle cx="710" cy="155" r="7" fill="#3b82f6" />
                  </g>
                </svg>
              </div>
            </div>

            <div className="landing-home-grid">
              <div className="landing-card" data-reveal>
                <div className="landing-kicker">Instant quotes</div>
                <h3 className="landing-h3">Compare plans in minutes</h3>
                <p className="landing-muted">Get the right coverage with clear inclusions, exclusions, and pricing.</p>
              </div>
              <div className="landing-card" data-reveal>
                <div className="landing-kicker">Paperless</div>
                <h3 className="landing-h3">Digital policy, always available</h3>
                <p className="landing-muted">Access policy documents, renewals, and updates from one dashboard.</p>
              </div>
              <div className="landing-card" data-reveal>
                <div className="landing-kicker">Assisted claims</div>
                <h3 className="landing-h3">Support when it matters most</h3>
                <p className="landing-muted">Step-by-step guidance with tracking—so you’re never left guessing.</p>
              </div>
            </div>
          </div>

          <div className="landing-fab" aria-label="Quick navigation">
            {sections.map((s) => (
              <button key={s.id} className="landing-fab-dot" onClick={() => scrollToSection(s.id)} aria-label={s.label} />
            ))}
          </div>
        </section>

        <section id="about" className="landing-section landing-about">
          <div className="landing-container">
            <div className="landing-section-head landing-surface" data-reveal>
              <h2 className="landing-h2">About InsureFlow</h2>
              <p className="landing-muted">
                We help you choose the right protection—without jargon, hidden fees, or confusing paperwork.
              </p>
            </div>

            <div className="landing-about-gallery" data-reveal>
              <div className="landing-about-shot">
                <img
                  className="landing-about-img"
                  src="https://images.unsplash.com/photo-1556155092-490a1ba16284?auto=format&fit=crop&w=1400&q=80"
                  alt=""
                  loading="lazy"
                />
                <div className="landing-about-cap">1. Tell us what you need</div>
              </div>
              <div className="landing-about-shot">
                <img
                  className="landing-about-img"
                  src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1400&q=80"
                  alt=""
                  loading="lazy"
                />
                <div className="landing-about-cap">2. Get clear options</div>
              </div>
              <div className="landing-about-shot">
                <img
                  className="landing-about-img"
                  src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1400&q=80"
                  alt=""
                  loading="lazy"
                />
                <div className="landing-about-cap">3. Buy & manage online</div>
              </div>
            </div>

            <div className="landing-split">
              <div className="landing-card landing-card-strong" data-reveal>
                <h3 className="landing-h3">Built on trust & clarity</h3>
                <p className="landing-muted">
                  Insurance should feel simple. We focus on transparent plans, helpful explanations, and a smooth
                  experience from purchase to claims.
                </p>
                <div className="landing-stat-row">
                  <div className="landing-stat" data-reveal>
                    <div className="landing-stat-value">10k+</div>
                    <div className="landing-stat-label">Customers served</div>
                  </div>
                  <div className="landing-stat" data-reveal>
                    <div className="landing-stat-value">4.8/5</div>
                    <div className="landing-stat-label">Customer rating</div>
                  </div>
                  <div className="landing-stat" data-reveal>
                    <div className="landing-stat-value">Same day</div>
                    <div className="landing-stat-label">Policy issuance</div>
                  </div>
                </div>
              </div>

              <div className="landing-steps" data-reveal>
                <h3 className="landing-h3">How it works</h3>
                <div className="landing-step">
                  <div className="landing-step-num">1</div>
                  <div>
                    <div className="landing-step-title">Tell us what you need</div>
                    <div className="landing-muted">Answer a few questions about you, your family, or your vehicle.</div>
                  </div>
                </div>
                <div className="landing-step">
                  <div className="landing-step-num">2</div>
                  <div>
                    <div className="landing-step-title">Get clear options</div>
                    <div className="landing-muted">See recommended plans with side-by-side benefits.</div>
                  </div>
                </div>
                <div className="landing-step">
                  <div className="landing-step-num">3</div>
                  <div>
                    <div className="landing-step-title">Buy & manage online</div>
                    <div className="landing-muted">Pay securely and access everything from your dashboard.</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="landing-feature-grid">
              <div className="landing-card" data-reveal>
                <h3 className="landing-h3">Clear recommendations</h3>
                <p className="landing-muted">Compare plans and understand what you get in plain language.</p>
              </div>
              <div className="landing-card" data-reveal>
                <h3 className="landing-h3">Digital-first experience</h3>
                <p className="landing-muted">Track, renew, and manage your policy from one place.</p>
              </div>
              <div className="landing-card" data-reveal>
                <h3 className="landing-h3">Human support</h3>
                <p className="landing-muted">When you need help, you talk to real people—fast.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="services" className="landing-section landing-services">
          <div className="landing-container">
            <div className="landing-section-head landing-surface" data-reveal>
              <h2 className="landing-h2">Services</h2>
              <p className="landing-muted">
                Coverage options designed for real life—personal, family, and business.
              </p>
            </div>

            <div className="landing-service-grid">
              <div className="landing-service" data-reveal>
                <div className="landing-service-media">
                  <img
                    className="landing-service-img"
                    src="https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=1200&q=80"
                    alt=""
                    loading="lazy"
                  />
                </div>
                <div className="landing-service-top">
                  <div className="landing-service-ico" aria-hidden="true">
                    <svg viewBox="0 0 24 24" role="presentation" aria-hidden="true">
                      <path d="M12 2l8 4v6c0 5-3.4 9.4-8 10-4.6-.6-8-5-8-10V6l8-4z" fill="currentColor" opacity="0.16" />
                      <path d="M12 4.3L6 7v5.1c0 4 2.7 7.4 6 8 3.3-.6 6-4 6-8V7l-6-2.7z" fill="currentColor" />
                    </svg>
                  </div>
                  <div className="landing-pill">Life</div>
                  <div className="landing-service-title">Life Insurance</div>
                </div>
                <p className="landing-muted">Plan for your family’s future with flexible term options.</p>
                <ul className="landing-list">
                  <li>Flexible coverage & riders</li>
                  <li>Easy renewals & policy access</li>
                </ul>
              </div>
              <div className="landing-service" data-reveal>
                <div className="landing-service-media">
                  <img
                    className="landing-service-img"
                    src="https://images.unsplash.com/photo-1576765607924-3f7b8410a787?auto=format&fit=crop&w=1200&q=80"
                    alt=""
                    loading="lazy"
                  />
                </div>
                <div className="landing-service-top">
                  <div className="landing-service-ico" aria-hidden="true">
                    <svg viewBox="0 0 24 24" role="presentation" aria-hidden="true">
                      <path d="M5 16l-1 3h2l1-3h10l1 3h2l-1-3H5z" fill="currentColor" opacity="0.18" />
                      <path d="M6 14l1.5-5h9L18 14H6z" fill="currentColor" />
                      <circle cx="8" cy="16.5" r="1.4" fill="currentColor" />
                      <circle cx="16" cy="16.5" r="1.4" fill="currentColor" />
                    </svg>
                  </div>
                  <div className="landing-pill">Health</div>
                  <div className="landing-service-title">Health Insurance</div>
                </div>
                <p className="landing-muted">Hospitalization, cashless networks, and add-ons that make sense.</p>
                <ul className="landing-list">
                  <li>Cashless hospital network</li>
                  <li>OPD & critical illness add-ons</li>
                </ul>
              </div>
              <div className="landing-service" data-reveal>
                <div className="landing-service-media">
                  <img
                    className="landing-service-img"
                    src="https://images.unsplash.com/photo-1525609004556-c46c7d6cf023?auto=format&fit=crop&w=1200&q=80"
                    alt=""
                    loading="lazy"
                  />
                </div>
                <div className="landing-service-top">
                  <div className="landing-service-ico" aria-hidden="true">
                    <svg viewBox="0 0 24 24" role="presentation" aria-hidden="true">
                      <path d="M3 10.5l9-6 9 6-9 6-9-6z" fill="currentColor" opacity="0.16" />
                      <path d="M12 6l7 4.6-7 4.6-7-4.6L12 6z" fill="currentColor" />
                      <path d="M12 15.2v6.8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
                    </svg>
                  </div>
                  <div className="landing-pill">Travel</div>
                  <div className="landing-service-title">Travel Insurance</div>
                </div>
                <p className="landing-muted">Emergency coverage and peace of mind wherever you go.</p>
                <ul className="landing-list">
                  <li>Medical & baggage coverage</li>
                  <li>24/7 assistance while abroad</li>
                </ul>
              </div>
              <div className="landing-service" data-reveal>
                <div className="landing-service-media">
                  <img
                    className="landing-service-img"
                    src="https://images.unsplash.com/photo-1526772662000-3f7b8410a787?auto=format&fit=crop&w=1200&q=80"
                    alt=""
                    loading="lazy"
                  />
                </div>
                <div className="landing-service-top">
                  <div className="landing-service-ico" aria-hidden="true">
                    <svg viewBox="0 0 24 24" role="presentation" aria-hidden="true">
                      <path d="M5 16l-1 3h2l1-3h10l1 3h2l-1-3H5z" fill="currentColor" opacity="0.18" />
                      <path d="M6 14l1.5-5h9L18 14H6z" fill="currentColor" />
                      <circle cx="8" cy="16.5" r="1.4" fill="currentColor" />
                      <circle cx="16" cy="16.5" r="1.4" fill="currentColor" />
                    </svg>
                  </div>
                  <div className="landing-pill">Vehicle</div>
                  <div className="landing-service-title">Motor Insurance</div>
                </div>
                <p className="landing-muted">Quick renewals, claim assistance, and transparent pricing.</p>
                <ul className="landing-list">
                  <li>Fast renewals & reminders</li>
                  <li>Paperless claims support</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section id="customers" className="landing-section landing-customers">
          <div className="landing-container">
            <div className="landing-section-head landing-surface" data-reveal>
              <h2 className="landing-h2">Satisfied customers</h2>
              <p className="landing-muted">Real stories from people who switched to simple, transparent coverage.</p>
            </div>

            <div className="landing-customer-grid">
              <div className="landing-customer" data-reveal>
                <div className="landing-customer-top">
                  <img
                    className="landing-avatar"
                    src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=120&h=120&q=80"
                    alt=""
                    loading="lazy"
                  />
                  <div className="landing-customer-id">
                    <div className="landing-customer-name">Aarav S.</div>
                    <div className="landing-customer-meta">Motor Insurance</div>
                  </div>
                  <div className="landing-rating" aria-label="5 star rating">★★★★★</div>
                </div>
                <p className="landing-muted">
                  Claim tracking was clear and fast. Everything was paperless and updates came right on time.
                </p>
              </div>

              <div className="landing-customer" data-reveal>
                <div className="landing-customer-top">
                  <img
                    className="landing-avatar"
                    src="https://images.unsplash.com/photo-1544725176-7c40e5a71c5e?auto=format&fit=crop&w=120&h=120&q=80"
                    alt=""
                    loading="lazy"
                  />
                  <div className="landing-customer-id">
                    <div className="landing-customer-name">Meera K.</div>
                    <div className="landing-customer-meta">Health Insurance</div>
                  </div>
                  <div className="landing-rating" aria-label="5 star rating">★★★★★</div>
                </div>
                <p className="landing-muted">
                  Plan comparison was easy to understand. Support helped me pick add-ons without pressure.
                </p>
              </div>

              <div className="landing-customer" data-reveal>
                <div className="landing-customer-top">
                  <img
                    className="landing-avatar"
                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&h=120&q=80"
                    alt=""
                    loading="lazy"
                  />
                  <div className="landing-customer-id">
                    <div className="landing-customer-name">Rohit P.</div>
                    <div className="landing-customer-meta">Life Insurance</div>
                  </div>
                  <div className="landing-rating" aria-label="5 star rating">★★★★★</div>
                </div>
                <p className="landing-muted">
                  Buying took minutes. Policy documents were instantly available and renewals are effortless.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="landing-section landing-contact">
          <div className="landing-container">
            <div className="landing-section-head landing-surface" data-reveal>
              <h2 className="landing-h2">Contact</h2>
              <p className="landing-muted">Tell us what you need—we’ll reach out with the next best step.</p>
            </div>

            <div className="landing-contact-grid">
              <div className="landing-contact-card" data-reveal>
                <div className="landing-contact-banner" aria-hidden="true">
                  <img
                    className="landing-contact-banner-img"
                    src="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1400&q=80"
                    alt=""
                    loading="lazy"
                  />
                </div>
                <div className="landing-contact-line">
                  <div className="landing-contact-k">Email</div>
                  <div className="landing-contact-v">support@insureflow.com</div>
                </div>
                <div className="landing-contact-line">
                  <div className="landing-contact-k">Phone</div>
                  <div className="landing-contact-v">+91 90000 00000</div>
                </div>
                <div className="landing-contact-line">
                  <div className="landing-contact-k">Hours</div>
                  <div className="landing-contact-v">Mon–Sun, 24/7</div>
                </div>
              </div>

              <form className="landing-form" onSubmit={handleFormSubmit} data-reveal>
                <div className="landing-field-row">
                  <label className="landing-label">
                    Name
                    <input
                      className="landing-input"
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleFormChange}
                      placeholder="Your full name"
                      required
                    />
                  </label>
                  <label className="landing-label">
                    Email
                    <input
                      className="landing-input"
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleFormChange}
                      placeholder="name@example.com"
                      required
                    />
                  </label>
                </div>
                <label className="landing-label">
                  Message
                  <textarea
                    className="landing-input landing-textarea"
                    name="message"
                    rows={5}
                    value={formData.message}
                    onChange={handleFormChange}
                    placeholder="What insurance are you looking for?"
                    required
                  />
                </label>
                <button type="submit" className="landing-btn landing-btn-primary landing-btn-block">
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}