import { Header } from "../../Components/Header";
import "./Home-page.css";
import axios from "axios";
import { useEffect, useState } from "react";
import { ProductGrid } from "./ProductGrid";
import home from "../../assets/image/home.png";

export function HomePage({cart}) {
  const [products, setProducts] = useState([]);
  useEffect(() => {
     axios.get('/api/products')
        .then((response) => {
            setProducts(response.data);
        });
     }, []);
  return (
    <>
      <title>Ecommerce Project</title>
      <link rel="icon" type="image/png" href={home} />
      <Header cart={cart} />
      <div className="home-page">
        <ProductGrid products={products} />
      </div>
    </>
  );
}
