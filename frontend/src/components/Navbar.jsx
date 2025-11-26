import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
    const token = localStorage.getItem("token");
    const nav = useNavigate();
    const logout = () => { localStorage.removeItem("token"); localStorage.removeItem("user"); nav("/"); };

    return (
        <div className="bg-white border-b shadow">
            <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
                <Link to="/" className="text-2xl font-bold text-purple-700">Krishna Sharma's Market</Link>

                <div className="flex items-center gap-3">
                    <Link to="/products" className="hidden md:inline">Products</Link>
                    {token ? (
                        <>
                            <Link to="/admin" className="px-3 py-1 border rounded">Admin</Link>
                            <button onClick={logout} className="px-3 py-1 bg-red-500 text-white rounded">Logout</button>
                        </>
                    ) : (
                        <>
                            <Link to="/login" className="px-3 py-1">Login</Link>
                            <Link to="/signup" className="px-3 py-1 bg-purple-600 text-white rounded">Sign up</Link>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}
