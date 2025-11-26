import { useState } from "react";
import axios from "axios";

export default function SignUp() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const submit = async (e) => {
        e.preventDefault();
        const res = await axios.post("http://localhost:5000/api/auth/signup", { name, email, password, confirmPassword });
        localStorage.setItem("token", res.data.token);
        alert("Sign Up successful!");
    };

    return (
        <div className="max-w-md mx-auto mt-10 p-6 border shadow rounded">
            <h1 className="text-2xl font-bold mb-4">Sign Up</h1>
            <form onSubmit={submit}>
                <input className="w-full p-2 border rounded mb-3" placeholder="Name" onChange={e => setName(e.target.value)} />
                <input className="w-full p-2 border rounded mb-3" placeholder="Email" onChange={e => setEmail(e.target.value)} />
                <input type="password" className="w-full p-2 border rounded mb-3" placeholder="Password" onChange={e => setPassword(e.target.value)} />
                <input type="password" className="w-full p-2 border rounded mb-3" placeholder="Confirm Password" onChange={e => setConfirmPassword(e.target.value)} />
                <button className="w-full py-2 bg-purple-600 text-white rounded">Sign Up</button>
            </form>
        </div>
    );
}
