import { Link } from "react-router-dom";
export default function ProductCard({ product }) {
    return (
        <div className="bg-white border rounded shadow">
            <Link to={`/product/${product._id}`}>
                <img src={product.thumbnail} alt={product.title} className="h-48 w-full object-cover rounded-t" />
                <div className="p-4">
                    <h3 className="text-lg font-semibold">{product.title}</h3>
                    <p className="text-sm text-gray-500">{product.genre}</p>
                </div>
            </Link>
        </div>
    );
}
