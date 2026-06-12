export function HomeHero() {

    function increaseCount() {
        let btn = document.getElementById("shopBtn");
        let count = Number(btn.getAttribute("data-count"));

        count++;

        btn.setAttribute("data-count", count);
        btn.innerText = `Shop Now (${count})`;
    }

    return (
        <section className="hero">
            <h1>Welcome to ShopEase</h1>
            <p>Discover Amazing Products at Best Prices</p>

            <button
                id="shopBtn"
                data-count="0"
                onClick={increaseCount}
            >
                Shop Now (0)
            </button>
        </section>
    );
}
