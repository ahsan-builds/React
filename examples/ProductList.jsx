const products = [
  { id: 1, name: "Notebook", price: 450 },
  { id: 2, name: "Pen", price: 80 },
];

function ProductCard({ name, price }) {
  return <li>{name} — Rs. {price}</li>;
}

export default function ProductList() {
  return (
    <section>
      <h2>Products</h2>
      <ul>{products.map(product => <ProductCard key={product.id} {...product} />)}</ul>
    </section>
  );
}
