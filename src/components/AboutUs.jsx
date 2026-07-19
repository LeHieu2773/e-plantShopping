// ============================================================
// FILE: src/components/AboutUs.jsx
// ============================================================
import React from "react";
import "./AboutUs.css";

const AboutUs = () => {
    return (
        <div className="about-us-container">
            <div className="about-us-content">
                <h1>About Paradise Nursery</h1>
                <div className="about-us-divider"></div>

                <div className="about-us-section">
                    <h2>Our Story</h2>
                    <p>
                        Paradise Nursery was founded in 2010 with a simple mission:
                        to bring the beauty and tranquility of nature into every home.
                        What started as a small family-run greenhouse has grown into
                        a beloved online destination for plant enthusiasts of all levels.
                    </p>
                    <p>
                        We believe that plants are more than just decoration — they are
                        companions that purify the air, boost mood, and create a sense
                        of peace in our busy lives. Every plant we ship is carefully
                        selected and nurtured with love to ensure it arrives healthy
                        and ready to thrive in its new home.
                    </p>
                </div>

                <div className="about-us-section">
                    <h2>Our Values</h2>
                    <div className="values-grid">
                        <div className="value-card">
                            <div className="value-icon">🌱</div>
                            <h3>Sustainability</h3>
                            <p>
                                We use eco-friendly packaging and partner with growers
                                who practice sustainable farming methods.
                            </p>
                        </div>
                        <div className="value-card">
                            <div className="value-icon">❤️</div>
                            <h3>Quality</h3>
                            <p>
                                Every plant is hand-inspected before shipping to ensure
                                it meets our high standards of health and beauty.
                            </p>
                        </div>
                        <div className="value-card">
                            <div className="value-icon">🤝</div>
                            <h3>Community</h3>
                            <p>
                                We're committed to building a community of plant lovers
                                who share knowledge, tips, and inspiration.
                            </p>
                        </div>
                    </div>
                </div>

                <div className="about-us-section">
                    <h2>Meet the Team</h2>
                    <div className="team-grid">
                        <div className="team-member">
                            <div className="team-avatar">🌿</div>
                            <h4>Emma Green</h4>
                            <p>Founder & CEO</p>
                        </div>
                        <div className="team-member">
                            <div className="team-avatar">🌸</div>
                            <h4>James Bloom</h4>
                            <p>Head Horticulturist</p>
                        </div>
                        <div className="team-member">
                            <div className="team-avatar">🌻</div>
                            <h4>Sophia Rose</h4>
                            <p>Customer Care</p>
                        </div>
                        <div className="team-member">
                            <div className="team-avatar">🌴</div>
                            <h4>Liam Fern</h4>
                            <p>Operations Manager</p>
                        </div>
                    </div>
                </div>

                <div className="about-us-section contact-section">
                    <h2>Get in Touch</h2>
                    <p>
                        Have questions or need plant care advice? We're here to help!
                        Reach out to us at <strong>hello@paradisenursery.com</strong>
                        or call us at <strong>(555) 123-4567</strong>.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default AboutUs;