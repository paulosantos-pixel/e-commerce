import ProductCard from "./components/ProductCard";

const productos = [
  { id: 1, name: "Barrita de proteina ", price: "10000", stock: 4 },
  { id: 2, name: "Gatorade de manzana ", price: "5200", stock: 2 },
  { id: 3, name: "Guantes de boxeo ", price: "40000", stock: 1 }
];

export default function App() {
  return (
    <div style={{display: "flex", flexWrap: "wrap", padding: "16px"}}>
      {productos.map((p) => (
        <ProductCard key={p.id} {...p} />
      ))}
    </div>
  );
}