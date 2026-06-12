import "../Navbar.css";

import { Logo } from "../Logo.jsx";
import { NavLinks } from "../NavLinks.jsx";
import { SearchBar } from "../SearchBar.jsx";
import { CartButton } from "../CartButton.jsx";

export function Navbar() {
    return (
        <nav className="navbar">

            <Logo />

            <NavLinks />

            <div className="search-cart">
                <SearchBar />
                <CartButton />
            </div>

        </nav>
    );
}