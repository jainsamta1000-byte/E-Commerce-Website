import ProductContainer from "./ProductContainer";
export function ProductGrid({ products, loadCart }) {
  return (
    <>
      <div className="products-grid">
        {products.map((product) => {
          return <ProductContainer product={product} loadCart={loadCart} />;
        })}
      </div>
    </>
  );
}
