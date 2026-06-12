import '../Product.css'
import { ProductHero } from "../ProductHero.jsx";
import { ProductCategories } from "../ProductCategories.jsx";
import { ProductList } from "../ProductList.jsx";
import { ProductFeatures } from "../ProductFeatures.jsx";
import { ProductBanner } from "../ProductBanner.jsx";

export function Product() {
    return (
        <>
            <ProductHero />
            <ProductCategories />
            <ProductList />
            <ProductFeatures />
            <ProductBanner />
        </>
    );
}