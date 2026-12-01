/* =========================================================
   PRODUCTS PAGE
   Showcases what ProJenius has built, then helps visitors build
   their own product and links to the pages that do the work.
   Backgrounds alternate:
     hero (navy) → our products (light) → how we build a product
     (navy, each step links to its solution page) → projects we have
     built (light) → got a product idea? (navy) → FAQ (light) →
     short closing card (last, white).
   Product data: Components/Products/productsData.js (shared with the
   homepage showcase).
========================================================= */

import { useRef } from "react";

import ProductsHero from "../../Components/Products/ProductsHero/ProductsHero.jsx";
import OurProducts from "../../Components/Products/OurProducts/OurProducts.jsx";
import YourProductNext from "../../Components/Products/YourProductNext/YourProductNext.jsx";
import useScrollReveal from "../../hooks/useScrollReveal.js";
import "../../styles/pages/SolutionsPages.css";
import HowWeBuildAProduct from "../../Components/Products/HowWeBuildAProduct/HowWeBuildAProduct.jsx";
import OurWork from "../../Components/Products/OurWork/OurWork.jsx";
import Questions from "../../Components/Products/Questions/Questions.jsx";

export default function ProductsPage() {
  const pageRef = useRef(null);
  useScrollReveal(pageRef);

  return (
    <main ref={pageRef} className="pjsv-page pj-products-page">
      <ProductsHero />
      <OurProducts />
      <HowWeBuildAProduct />
      <OurWork />
      <YourProductNext />
      <Questions />
    </main>
  );
}
