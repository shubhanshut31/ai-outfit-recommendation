import axios from "axios";
import { useState } from "react";

export default function AdminPanel() {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [thumbnail, setThumbnail] = useState(null);
    const [images, setImages] = useState([]);

    const token = localStorage.getItem("token");

    const submit = async (e) => {
        e.preventDefault();
        const formData = new FormData();
        formData.append("title", title);
        formData.append("description", description);
        if (thumbnail) formData.append("thumbnail", thumbnail);
        for (let i = 0; i < images.length; i++) formData.append("images", images[i]);

        try {
            const res = await axios.post(`${process.env.REACT_APP_API_URL || "http://localhost:5000"}/api/admin/product`, formData, {
                headers: { "Content-Type": "multipart/form-data", Authorization: `Bearer ${token}` }
            });
            alert("Created");
        } catch (err) { console.error(err); alert(err.response?.data || "Error"); }
    };

    return (
        <div className="max-w-3xl mx-auto p-6">
            <h1 className="text-2xl mb-4">Admin — Add Product</h1>
            <form onSubmit={submit} className="space-y-3">
                <input value={title} onChange={e => setTitle(e.target.value)} className="w-full p-2 border" placeholder="Title" />
                <textarea value={description} onChange={e => setDescription(e.target.value)} className="w-full p-2 border" placeholder="Description" />
                <div>
                    <label className="block">Thumbnail</label>
                    <input type="file" accept="image/*" onChange={e => setThumbnail(e.target.files[0])} />
                </div>
                <div>
                    <label className="block">Images (carousel)</label>
                    <input type="file" accept="image/*" multiple onChange={e => setImages(e.target.files)} />
                </div>
                <button className="px-4 py-2 bg-green-600 text-white rounded">Create</button>
            </form>
        </div>
    );
}
