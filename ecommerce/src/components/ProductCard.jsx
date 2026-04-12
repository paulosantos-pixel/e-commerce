export default function ProductCard({ name, price, stock }) {
    return (
        <div>
            <h2>{name}</h2>
            <p>${price.toLocaleString("es-AR")}</p>
            <span>{stock > 0 ? "en stock": "sin stock"}</span>
        </div>
    );
}

