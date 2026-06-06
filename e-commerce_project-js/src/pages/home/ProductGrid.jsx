import ProductContainer from "./ProductContainer";
export function ProductGrid({ products, loadCart }) {
  return (
    <>
      <div className="products-grid">
        {products.map((product) => (
          <ProductContainer key={product.id} product={product} loadCart={loadCart} />
        ))}
      </div>
    </>
  );
}
