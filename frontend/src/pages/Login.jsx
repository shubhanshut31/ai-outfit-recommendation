import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
    const [email, setEmail] = useState(""); const [password, setPassword] = useState("");
    const nav = useNavigate();
    const submit = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post(`${process.env.REACT_APP_API_URL || "http://localhost:5000"}/api/auth/login`, { email, password });
            localStorage.setItem("token", res.data.token);
            localStorage.setItem("user", JSON.stringify(res.data.user));
            nav("/");
        } catch (err) { alert(err.response?.data || "Login failed"); }
    };
    return (
        <div className="max-w-md mx-auto mt-10 p-6 border rounded">
            <h2 className="text-2xl mb-4">Login</h2>
            <form onSubmit={submit}>
                <input value={email} onChange={e => setEmail(e.target.value)} className="w-full p-2 border rounded mb-3" placeholder="Email" />
                <input type="password" value={password} onChange={e => setPassword(e.target.value)} className="w-full p-2 border rounded mb-3" placeholder="Password" />
                <button className="w-full py-2 bg-purple-600 text-white rounded">Login</button>
            </form>
        </div>
    );
}
