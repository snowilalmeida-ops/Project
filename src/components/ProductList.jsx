export function ProductList() {
    return (
        <section className="product-list">
            <h2>All Products</h2>

            <div className="product-grid">

                <div className="product-card">
                    <img
                        src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400"
                        alt="Running Shoes"
                    />
                    <h3>Running Shoes</h3>
                    <p>₹1,999</p>
                </div>

                <div className="product-card">
                    <img
                        src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400"
                        alt="Headphones"
                    />
                    <h3>Headphones</h3>
                    <p>₹2,499</p>
                </div>

                <div className="product-card">
                    <img
                        src="https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=400"
                        alt="Smart Watch"
                    />
                    <h3>Smart Watch</h3>
                    <p>₹3,499</p>
                </div>

                <div className="product-card">
                    <img
                        src="https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400"
                        alt="Jacket"
                    />
                    <h3>Winter Jacket</h3>
                    <p>₹2,299</p>
                </div>

                <div className="product-card">
                    <img
                        src="https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=400&q=80"
                        alt="Casual T-Shirt"
                    />
                    <h3>Casual T-Shirt</h3>
                    <p>₹799</p>
                </div>

                <div className="product-card">
                    <img
                        src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400"
                        alt="Watch"
                    />
                    <h3>Premium Watch</h3>
                    <p>₹4,999</p>
                </div>

            </div>
        </section>
    );
}