import { Header } from "../../Components/Header";
import "./Home-page.css";
import { ProductGrid } from "./ProductGrid";
import home from "../../assets/image/home.png";

export function HomePage({cart, loadCart,products}) {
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
