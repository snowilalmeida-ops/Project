import "./SearchBar.css";

export function SearchBar() {
    return (
        <div className="search-container">
            <input
                type="text"
                placeholder="Search..."
                className="search-bar"
            />
        </div>
    );
}