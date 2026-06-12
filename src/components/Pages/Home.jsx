import "../Home.css";

import { HomeHero } from "../HomeHero.jsx";
import { HomeCategories } from "../HomeCategories.jsx";
import { HomeFeaturedProduct } from "../HomeFeaturedProduct.jsx";
import { HomeOffers } from "../HomeOffers.jsx";
import { HomeFooter } from "../HomeFooter.jsx";

export function Home() {
    return (
        <>
            <HomeHero />
            <HomeCategories />
            <HomeFeaturedProduct />
            <HomeOffers />
            <HomeFooter />
        </>
    );
}