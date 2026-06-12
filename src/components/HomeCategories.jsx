
import "./HomeCategories.css";
import "./HomeCategories.css";

export function HomeCategories() {
    const categories = [
        {
            name: "Fashion",
            image: "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04",
            available: true,
        },
        {
            name: "Electronics",
            image: "https://images.unsplash.com/photo-1498049794561-7780e7231661",
            available: true,
        },
        {
            name: "Footwear",
            image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff",
            available: true,
        },
        {
            name: "Accessories",
            image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49",
            available: false,
        },
    ];

    return (
        <section className="categories">
            <h2>Shop by Category</h2>

            <div className="category-grid">
                {categories.map((category, index) => (
                    <div className="category-card" key={index}>
                        <img
                            src={category.image}
                            alt={category.name}
                            className="category-image"
                        />

                        <div className="category-content">
                            <h3>{category.name}</h3>

                            <span
                                className={
                                    category.available
                                        ? "status available"
                                        : "status unavailable"
                                }
                            >
                                {category.available
                                    ? "✓ Available"
                                    : "✗ Out of Stock"}
                            </span>

                            <button>Explore</button>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}