import "./HomeOffers.css";

export function HomeOffers() {
    return (
        <section className="offers">
            <h2>Special Offers</h2>
            <p className="offer-text">
                Up to 50% OFF on selected products!
            </p>

            <div className="offer-grid">

                <div className="offer-card">
                    <img
                        src="https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=500"
                        alt="Smart Watch"
                    />
                    <h3>Smart Watch</h3>
                    <span className="discount">50% OFF</span>
                </div>

                <div className="offer-card">
                    <img
                        src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
                        alt="Headphones"
                    />
                    <h3>Headphones</h3>
                    <span className="discount">60% OFF</span>
                </div>

                <div className="offer-card">
                    <img
                        src="https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500"
                        alt="Jacket"
                    />
                    <h3>Jacket</h3>
                    <span className="discount">40% OFF</span>
                </div>

                <div className="offer-card">
                    <img
                        src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
                        alt="Watch"
                    />
                    <h3>Premium Watch</h3>
                    <span className="discount">70% OFF</span>
                </div>

            </div>
        </section>
    );
}