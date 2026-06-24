import { Link } from "react-router-dom";
import "./Navlinks.css";
export function NavLinks() {
    return (
        <div className="nav-links">
            <Link to="/">Home</Link>
            <Link to="/about">About</Link>
            <Link to="/product">Product</Link>
            <Link to="/contact">Contact</Link>
        </div>
    );
}
