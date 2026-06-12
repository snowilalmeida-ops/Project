import "./Contact.css";

export function ContactForm() {
    return (
        <section className="contact-wrapper">
            <div className="contact-card">
                <h2 className="contact-title">Contact Us</h2>

                <p className="contact-subtitle">
                    We'd love to hear from you. Send us a message!
                </p>

                <form className="contact-form">
                    <input
                        type="text"
                        placeholder="Enter Your Name"
                        className="contact-input"
                    />

                    <input
                        type="email"
                        placeholder="Enter Your Email"
                        className="contact-input"
                    />

                    <textarea
                        placeholder="Write Your Message..."
                        rows="5"
                        className="contact-textarea"
                    ></textarea>

                    <button type="submit" className="contact-button">
                        Send Message
                    </button>
                </form>
            </div>
        </section>
    );
}