import { useState } from "react";
import "./Contact.css";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: ""
  });

  const [submitStatus, setSubmitStatus] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simple validation
    if (formData.name && formData.email && formData.message) {
      setSubmitStatus("success");
      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: ""
      });
      setTimeout(() => setSubmitStatus(null), 5000);
    } else {
      setSubmitStatus("error");
    }
  };

  const contactMethods = [
    {
      icon: "📧",
      title: "Email",
      value: "support@insureflow.com",
      description: "Send us an email anytime"
    },
    {
      icon: "📞",
      title: "Phone",
      value: "+1 (800) 123-4567",
      description: "Call us during business hours"
    },
    {
      icon: "📍",
      title: "Address",
      value: "123 Insurance Street, Financial District",
      description: "Visit our headquarters"
    },
    {
      icon: "⏰",
      title: "Hours",
      value: "24/7 Support",
      description: "We're always here to help"
    }
  ];

  return (
    <div className="contact-container">
      {/* Hero Section */}
      <section className="contact-hero">
        <div className="contact-hero-content">
          <h1>Get In Touch</h1>
          <p>We'd love to hear from you. Send us a message and we'll respond as soon as possible.</p>
        </div>
      </section>

      <div className="contact-content">
        {/* Contact Methods */}
        <section className="contact-methods">
          <h2>Contact Information</h2>
          <div className="methods-grid">
            {contactMethods.map((method, index) => (
              <div key={index} className="method-card">
                <span className="method-icon">{method.icon}</span>
                <h4>{method.title}</h4>
                <p className="method-value">{method.value}</p>
                <p className="method-desc">{method.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Contact Form Section */}
        <section className="contact-form-section">
          <h2>Send us a Message</h2>
          
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="name">Full Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your Name"
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email Address *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your.email@example.com"
                  required
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="phone">Phone Number</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+1 (800) 123-4567"
                />
              </div>
              <div className="form-group">
                <label htmlFor="subject">Subject *</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="How can we help?"
                  required
                />
              </div>
            </div>

            <div className="form-group full-width">
              <label htmlFor="message">Message *</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell us more about your inquiry..."
                rows="8"
                required
              ></textarea>
            </div>

            {submitStatus === "success" && (
              <div className="alert alert-success">
                ✓ Thank you! Your message has been sent successfully. We'll get back to you soon.
              </div>
            )}

            {submitStatus === "error" && (
              <div className="alert alert-error">
                ✗ Please fill in all required fields.
              </div>
            )}

            <button type="submit" className="submit-btn">Send Message</button>
          </form>
        </section>
      </div>

      {/* FAQ Section */}
      <section className="faq-section">
        <h2>Frequently Asked Questions</h2>
        <div className="faq-grid">
          <div className="faq-item">
            <h4>What are your response times?</h4>
            <p>We typically respond within 24 hours during business days and within 48 hours on weekends.</p>
          </div>
          <div className="faq-item">
            <h4>Do you offer trial periods?</h4>
            <p>Yes! We offer a 14-day free trial for new users. No credit card required.</p>
          </div>
          <div className="faq-item">
            <h4>What support options are available?</h4>
            <p>We offer email, phone, and live chat support. Premium customers get dedicated account managers.</p>
          </div>
          <div className="faq-item">
            <h4>Can I schedule a demo?</h4>
            <p>Absolutely! Contact our sales team to schedule a personalized demo at your convenience.</p>
          </div>
          <div className="faq-item">
            <h4>How secure is my data?</h4>
            <p>We use enterprise-grade encryption and comply with all major data protection regulations.</p>
          </div>
          <div className="faq-item">
            <h4>What about training and onboarding?</h4>
            <p>We provide comprehensive onboarding, training, and ongoing support for all customers.</p>
          </div>
        </div>
      </section>

      {/* LinkedIn/Social Section */}
      <section className="social-section">
        <h2>Follow Us</h2>
        <p>Stay updated with the latest insurance industry insights and company news</p>
        <div className="social-links">
          <a href="#" className="social-btn">🔗 LinkedIn</a>
          <a href="#" className="social-btn">🐦 Twitter</a>
          <a href="#" className="social-btn">📘 Facebook</a>
          <a href="#" className="social-btn">📱 Instagram</a>
        </div>
      </section>
    </div>
  );
}
