export function AboutTeam() {
    return (
        <section className="about-team">
            <h2>Meet Our Team</h2>

            <div className="team-grid">

                <div className="team-card">
                    <img
                        src="https://randomuser.me/api/portraits/men/32.jpg"
                        alt="John Doe"
                    />
                    <h3>John Doe</h3>
                    <h4>Founder & CEO</h4>
                    <p>
                        John founded ShopEase with a vision to make online
                        shopping simple, affordable, and enjoyable for everyone.
                    </p>
                </div>

                <div className="team-card">
                    <img
                        src="https://randomuser.me/api/portraits/women/44.jpg"
                        alt="Sarah Smith"
                    />
                    <h3>Sarah Smith</h3>
                    <h4>Marketing Head</h4>
                    <p>
                        Sarah leads our marketing team and helps connect
                        customers with the best deals and products.
                    </p>
                </div>

                <div className="team-card">
                    <img
                        src="https://randomuser.me/api/portraits/men/65.jpg"
                        alt="Alex Johnson"
                    />
                    <h3>Alex Johnson</h3>
                    <h4>Product Manager</h4>
                    <p>
                        Alex ensures that every product meets our quality
                        standards and customer expectations.
                    </p>
                </div>

            </div>
        </section>
    );
}