export function ProductFeatures() {
    return (
        <section className="product-features">

            <h2>Featured Product</h2>

            <div className="feature-card">

                <img
                    src="https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=600"
                    alt="Smart Watch"
                />

                <div className="feature-content">
                    <h3>Smart Watch Pro</h3>

                    <p className="description">
                        Track your fitness, monitor your health,
                        receive notifications, and stay connected
                        with our latest Smart Watch.
                    </p>

                    <p className="price">
                        <span className="old-price">₹4,999</span>
                        ₹3,499
                    </p>

                    <span className="discount">
                        30% OFF
                    </span>

                    <button>Buy Now</button>
                </div>

            </div>

        </section>
    );
}