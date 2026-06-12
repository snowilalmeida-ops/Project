export function ProductCategories() {
    return (
        <section className="product-categories">
            <h2>Categories</h2>

            <div className="category-grid">

                <div className="category-card">
                    <img
                        src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400"
                        alt="Fashion"
                    />
                    <h3>Fashion</h3>
                </div>

                <div className="category-card">
                    <img
                        src="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400"
                        alt="Electronics"
                    />
                    <h3>Electronics</h3>
                </div>

                <div className="category-card">
                    <img
                        src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400"
                        alt="Footwear"
                    />
                    <h3>Footwear</h3>
                </div>

                <div className="category-card">
                    <img
                        src="https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=400"
                        alt="Accessories"
                    />
                    <h3>Accessories</h3>
                </div>

            </div>
        </section>
    );
}