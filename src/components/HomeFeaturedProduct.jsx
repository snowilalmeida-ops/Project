import "./HomeFeaturedProduct.css";

export function HomeFeaturedProduct() {
    return (
        <section className="featured-products">
            <h2>Featured Products</h2>

            <div className="product-grid">

                <div className="product-card">
                    <img
                        src="https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=500"
                        alt="Smart Watch"
                    />
                    <h3>Smart Watch</h3>
                    <p className="price">₹2,499</p>
                    <button>Add To Cart</button>
                </div>

                <div className="product-card">
                    <img
                        src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
                        alt="Headphones"
                    />
                    <h3>Headphones</h3>
                    <p className="price">₹1,999</p>
                    <button>Add To Cart</button>
                </div>

                <div className="product-card">
                    <img
                        src="https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500"
                        alt="Jacket"
                    />
                    <h3>Jacket</h3>
                    <p className="price">₹1,299</p>
                    <button>Add To Cart</button>
                </div>

            </div>
        </section>
    );
}