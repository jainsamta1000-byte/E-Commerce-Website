import { Header } from "../../Components/Header";
import "./Home-page.css";
import axios from "axios";
import { useEffect, useState } from "react";
import { ProductGrid } from "./ProductGrid";
import home from "../../assets/image/home.png";

export function HomePage({cart, loadCart}) {
  const [products, setProducts] = useState([]);
 useEffect(() => {
  (async () => {
    try {
      const response = await axios.get('/api/products');
      setProducts(response.data);
    } catch (error) {
      console.error("Failed to fetch products:", error);
    }
  })();
}, []);
  return (
    <>
      <title>Ecommerce Project</title>
      <link rel="icon" type="image/png" href={home} />
      <Header cart={cart}  />
      <div className="home-page">
        <ProductGrid products={products} loadCart={loadCart} />
      </div>
    </>
  );
}
