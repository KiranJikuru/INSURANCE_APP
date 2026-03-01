import "./About.css";
import { useState, useEffect } from "react";

export default function About() {
  const [scrollPosition, setScrollPosition] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollPosition(window.scrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const teamMembers = [
    {
      name: "Sarah Johnson",
      role: "CEO & Founder",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&h=300&fit=crop",
      bio: "20+ years of insurance industry experience"
    },
    {
      name: "Michael Chen",
      role: "CTO",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop",
      bio: "Expert in fintech and insurance technology"
    },
    {
      name: "Emily Rodriguez",
      role: "Head of Operations",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop",
      bio: "Specialist in process optimization"
    },
    {
      name: "David Williams",
      role: "Head of Customer Success",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&h=300&fit=crop",
      bio: "Dedicated to customer satisfaction"
    }
  ];

  const milestones = [
    { year: "2020", event: "InsureFlow Founded" },
    { year: "2021", event: "1,000+ Users Milestone" },
    { year: "2023", event: "Expanded to 5 Countries" },
    { year: "2026", event: "10,000+ Active Users" }
  ];

  return (
    <div className="about-container">
      {/* Hero Section */}
      <section className="about-hero" style={{ transform: `translateY(${scrollPosition * 0.3}px)` }}>
        <div className="about-hero-bg"></div>
        <div className="about-hero-content">
          <h1>About InsureFlow</h1>
          <p>Revolutionizing Insurance Management Through Innovation</p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="mission-section">
        <div className="mission-content">
          <div className="mission-card mission-card-1">
            <img src="https://images.unsplash.com/photo-1492724441997-5dc865305da7?w=120&h=120&fit=crop" alt="mission" className="mission-icon-img" />
            <h3>Our Mission</h3>
            <p>
              To simplify insurance management by providing an intuitive, 
              accessible, and comprehensive platform that connects managers, 
              agencies, advisors, and customers in a seamless ecosystem.
            </p>
          </div>
          <div className="mission-card mission-card-2">
            <img src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=120&h=120&fit=crop" alt="vision" className="mission-icon-img" />
            <h3>Our Vision</h3>
            <p>
              To become the leading insurance management platform globally, 
              enabling businesses to grow and customers to manage their 
              insurance with confidence and ease.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Overview */}
      <section className="stats-overview">
        <div className="stats-item">
          <h4>10,000+</h4>
          <p>Happy Users</p>
        </div>
        <div className="stats-item">
          <h4>$500M+</h4>
          <p>Policies Managed</p>
        </div>
        <div className="stats-item">
          <h4>50+</h4>
          <p>Companies Trust Us</p>
        </div>
        <div className="stats-item">
          <h4>99.9%</h4>
          <p>Uptime Guarantee</p>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="why-choose-us">
        <h2>Why Choose InsureFlow?</h2>
        <div className="reasons-grid">
          <div className="reason-card">
            <img src="https://images.unsplash.com/photo-1521791136064-7986c2920216?w=64&h=64&fit=crop" alt="industry" className="reason-icon-img" />
            <h4>Industry Leading</h4>
            <p>Built by insurance experts with decades of experience</p>
          </div>
          <div className="reason-card">
            <img src="https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?w=64&h=64&fit=crop" alt="customizable" className="reason-icon-img" />
            <h4>Fully Customizable</h4>
            <p>Tailor the platform to suit your specific business needs</p>
          </div>
          <div className="reason-card">
            <img src="https://images.unsplash.com/photo-1495567720989-cebdbdd97913?w=64&h=64&fit=crop" alt="analytics" className="reason-icon-img" />
            <h4>Advanced Analytics</h4>
            <p>Real-time insights and comprehensive reporting tools</p>
          </div>
          <div className="reason-card">
            <img src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=64&h=64&fit=crop" alt="global" className="reason-icon-img" />
            <h4>Global Scale</h4>
            <p>Operating in multiple countries with local expertise</p>
          </div>
          <div className="reason-card">
            <img src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=64&h=64&fit=crop" alt="track" className="reason-icon-img" />
            <h4>Proven Track Record</h4>
            <p>Trusted by 10,000+ users worldwide</p>
          </div>
          <div className="reason-card">
            <img src="https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=64&h=64&fit=crop" alt="support" className="reason-icon-img" />
            <h4>Dedicated Support</h4>
            <p>24/7 customer support and technical assistance</p>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="team-section">
        <h2>Meet Our Leadership Team</h2>
        <p className="team-subtitle">Experienced professionals dedicated to your success</p>
        <div className="team-grid">
          {teamMembers.map((member, index) => (
            <div key={index} className="team-card">
              <div className="team-card-bg"></div>
              <img src={member.image} alt={member.name} className="team-image" />
              <h4>{member.name}</h4>
              <p className="team-role">{member.role}</p>
              <p className="team-bio">{member.bio}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Timeline/Milestones */}
      <section className="milestone-section">
        <h2>Our Journey</h2>
        <p className="milestone-subtitle">From startup to industry leader</p>
        <div className="timeline">
          {milestones.map((milestone, index) => (
            <div key={index} className="timeline-item">
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <span className="timeline-year">{milestone.year}</span>
                <p className="timeline-event">{milestone.event}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Values Section */}
      <section className="values-section">
        <h2>Our Core Values</h2>
        <div className="values-grid">
          <div className="value-card">
            <img src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=80&h=80&fit=crop" alt="innovation" className="value-icon-img" />
            <h3>Innovation</h3>
            <p>Constantly pushing boundaries and improving our platform</p>
          </div>
          <div className="value-card">
            <img src="https://images.unsplash.com/photo-1531497865144-046e2f10f9a1?w=80&h=80&fit=crop" alt="integrity" className="value-icon-img" />
            <h3>Integrity</h3>
            <p>Building trust through transparency and honesty</p>
          </div>
          <div className="value-card">
            <img src="https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?w=80&h=80&fit=crop" alt="excellence" className="value-icon-img" />
            <h3>Excellence</h3>
            <p>Delivering the highest quality solutions and support</p>
          </div>
        </div>
      </section>
    </div>
  );
}
