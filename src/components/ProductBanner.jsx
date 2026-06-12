export function ProductBanner() {
    return (
        <section className="product-banner">

            <div className="banner-content">
                <h2>Free Shipping on Orders Above ₹999</h2>

                <p>
                    Shop now and enjoy exciting discounts,
                    premium products, and fast delivery.
                </p>

                <button>Shop Now</button>
            </div>

            <div className="banner-image">
                <img
                    src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600"
                    alt="Shopping Offer"
                />
            </div>

        </section>
    );
}