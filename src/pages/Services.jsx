import "./Services.css";

export default function Services() {
  const services = [
    {
      icon: "📊",
      title: "Manager Dashboard",
      description: "Complete oversight of operations with real-time analytics, performance metrics, and strategic insights.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop",
      features: ["Real-time Analytics", "Performance Reports", "Staff Management", "Financial Insights"]
    },
    {
      icon: "🏢",
      title: "Agency Management",
      description: "Manage multiple agencies with agent tracking, commission management, and sales targets.",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=300&fit=crop",
      features: ["Advisor Management", "Commission Tracking", "Sales Goals", "Territory Management"]
    },
    {
      icon: "👤",
      title: "Advisor Tools",
      description: "Empower advisors with client management, policy creation, and commission tracking tools.",
      image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400&h=300&fit=crop",
      features: ["Client Database", "Policy Management", "Commission Tracking", "Performance Metrics"]
    },
    {
      icon: "💳",
      title: "Customer Portal",
      description: "User-friendly interface for customers to manage policies, file claims, and track benefits.",
      image: "https://images.unsplash.com/photo-1563986768609-92ecb05ae61f?w=400&h=300&fit=crop",
      features: ["Policy Management", "Claims Filing", "Benefit Tracking", "Document Storage"]
    },
    {
      icon: "🔐",
      title: "Security & Compliance",
      description: "Enterprise-grade security with encryption, compliance with regulations, and data protection.",
      image: "https://images.unsplash.com/photo-1563986768559-942971cd756c?w=400&h=300&fit=crop",
      features: ["Data Encryption", "Compliance Audit", "Access Control", "Data Backup"]
    },
    {
      icon: "📱",
      title: "Mobile App",
      description: "Access InsureFlow on the go with our responsive mobile application.",
      image: "https://images.unsplash.com/photo-1512941691920-25bda36dc643?w=400&h=300&fit=crop",
      features: ["iOS & Android", "Offline Mode", "Push Notifications", "Mobile Banking"]
    }
  ];

  const features = [
    {
      category: "Performance",
      items: [
        "99.9% Uptime Guarantee",
        "Lightning-fast Load Times",
        "Scalable Infrastructure",
        "Global CDN Network"
      ]
    },
    {
      category: "Security",
      items: [
        "SSL/TLS Encryption",
        "Two-Factor Authentication",
        "Regular Security Audits",
        "GDPR & CCPA Compliant"
      ]
    },
    {
      category: "Support",
      items: [
        "24/7 Customer Support",
        "Dedicated Account Manager",
        "Training & Onboarding",
        "Priority Support"
      ]
    }
  ];

  const pricing = [
    {
      name: "Starter",
      price: "$99",
      period: "/month",
      description: "Perfect for small agencies",
      features: ["Up to 50 Users", "Basic Analytics", "Email Support", "Standard Features"],
      highlighted: false
    },
    {
      name: "Professional",
      price: "$299",
      period: "/month",
      description: "For growing businesses",
      features: ["Up to 500 Users", "Advanced Analytics", "Priority Support", "All Features", "API Access"],
      highlighted: true
    },
    {
      name: "Enterprise",
      price: "Custom",
      period: "pricing",
      description: "For large organizations",
      features: ["Unlimited Users", "Custom Analytics", "Dedicated Support", "White Label", "Custom Integration"],
      highlighted: false
    }
  ];

  return (
    <div className="services-container">
      {/* Hero Section */}
      <section className="services-hero">
        <div className="services-hero-content">
          <h1>Our Services</h1>
          <p>Comprehensive solutions for every role in the insurance ecosystem</p>
        </div>
      </section>

      {/* Main Services */}
      <section className="main-services">
        <h2>What We Offer</h2>
        <div className="services-grid">
          {services.map((service, index) => (
            <div key={index} className="service-card">
              <img src={service.image} alt={service.title} className="service-image" />
              <span className="service-icon">{service.icon}</span>
              <h3>{service.title}</h3>
              <p className="service-description">{service.description}</p>
              <ul className="features-list">
                {service.features.map((feature, idx) => (
                  <li key={idx}>✓ {feature}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Core Features */}
      <section className="core-features">
        <h2>Core Features</h2>
        <div className="features-categories">
          {features.map((category, index) => (
            <div key={index} className="feature-category">
              <h3>{category.category}</h3>
              <ul>
                {category.items.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing Section */}
      <section className="pricing-section">
        <h2>Simple, Transparent Pricing</h2>
        <p className="pricing-subtitle">Choose the plan that fits your business needs</p>
        <div className="pricing-grid">
          {pricing.map((plan, index) => (
            <div key={index} className={`pricing-card ${plan.highlighted ? "highlighted" : ""}`}>
              <h4>{plan.name}</h4>
              <div className="price">
                <span className="amount">{plan.price}</span>
                <span className="period">{plan.period}</span>
              </div>
              <p className="plan-description">{plan.description}</p>
              <ul className="plan-features">
                {plan.features.map((feature, idx) => (
                  <li key={idx}>✓ {feature}</li>
                ))}
              </ul>
              <button className={`plan-btn ${plan.highlighted ? "primary" : "secondary"}`}>
                Get Started
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Integration Section */}
      <section className="integration-section">
        <h2>Integrations & Partnerships</h2>
        <p>InsureFlow integrates seamlessly with your existing tools and systems</p>
        <div className="integrations-grid">
          <div className="integration-item">
            <span>🔌 API</span>
            <p>RESTful API</p>
          </div>
          <div className="integration-item">
            <span>📊 CRM</span>
            <p>Salesforce, HubSpot</p>
          </div>
          <div className="integration-item">
            <span>💾 Storage</span>
            <p>AWS, Azure, Google Cloud</p>
          </div>
          <div className="integration-item">
            <span>💰 Payment</span>
            <p>Stripe, PayPal</p>
          </div>
          <div className="integration-item">
            <span>📧 Email</span>
            <p>SendGrid, Mailchimp</p>
          </div>
          <div className="integration-item">
            <span>📞 Communication</span>
            <p>Twilio, Slack</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="services-cta">
        <h2>Ready to Get Started?</h2>
        <p>Join thousands of businesses using InsureFlow to streamline their operations</p>
        <div className="cta-buttons">
          <button className="cta-btn primary">Start Free Trial</button>
          <button className="cta-btn secondary">Schedule Demo</button>
        </div>
      </section>
    </div>
  );
}
