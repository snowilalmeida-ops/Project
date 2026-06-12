import "./Logo.css";

export function Logo() {
    return (
        <div className="logo-container">
            <img
                src="https://cdn-icons-png.flaticon.com/512/3081/3081559.png"
                alt="ShopEase Logo"
                className="logo-image"
            />

            <div className="logo-content">
                <h1 className="logo-title">ShopEase</h1>

                <p className="logo-description">
                    ShopEase is your one-stop online shopping destination.
                    Discover fashion, electronics, footwear, accessories,
                    and much more at amazing prices with exciting offers.
                </p>
            </div>
        </div>
    );
}