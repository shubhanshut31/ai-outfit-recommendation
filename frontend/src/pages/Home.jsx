import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Home() {
    const [products, setProducts] = useState([]);

    useEffect(() => {
        // Dummy static data
        setProducts([
            {
                _id: "1",
                title: "Space Express",
                genre: "Fantasy / Adventure",
                thumbnail: "https://i.postimg.cc/sX6n0nBw/space-express-thumb.jpg",
                images: [
                    "https://i.postimg.cc/SQ6qcW78/space1.jpg",
                    "https://i.postimg.cc/FzFm6PkP/space2.jpg",
                    "https://i.postimg.cc/Vk5tC1Vz/space3.jpg"
                ],
                description: "An adventurous journey through galaxies with Taru and Akong.",
                videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
                keywords: ["Space", "Kids", "Alien"],
            },
            {
                _id: "2",
                title: "Galaxy Adventures",
                genre: "Sci-fi / Kids",
                thumbnail: "https://i.postimg.cc/1t86108D/galaxy-thumb.jpg",
                images: [
                    "https://i.postimg.cc/9fBpyZy9/galaxy1.jpg",
                    "https://i.postimg.cc/3xKY2Ldn/galaxy2.jpg"
                ],
                description: "A sci-fi kids show featuring robots and talking planets.",
                videoUrl: "https://www.youtube.com/embed/ysz5S6PUM-U",
                keywords: ["Galaxy", "Robots", "Adventure"],
            },
            {
                _id: "3",
                title: "Star Journey",
                genre: "Adventure",
                thumbnail: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa",
                images: [
                    "https://images.unsplash.com/photo-1454789548928-9efd52dc4031",
                    "https://images.unsplash.com/photo-1462331940025-496dfbfc7564"
                ],
                description: "A visual journey through stars and nebula.",
                videoUrl: "https://www.youtube.com/embed/21X5lGlDOfg",
                keywords: ["Stars", "Adventure", "Space"],
            },
            {
                _id: "4",
                title: "Robot World",
                genre: "Tech / Animation",
                thumbnail: "https://images.unsplash.com/photo-1581093458791-9d6716c2db74",
                images: [
                    "https://images.unsplash.com/photo-1581090700871-30c88b7b44e4",
                    "https://images.unsplash.com/photo-1565372918673-66c318e4645f"
                ],
                description: "A futuristic robot city with friendly and funny robots.",
                videoUrl: "https://www.youtube.com/embed/h5k1jkvH0sY",
                keywords: ["Robots", "Tech"],
            },
            {
                _id: "5",
                title: "Ocean Tales",
                genre: "Kids / Adventure",
                thumbnail: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
                images: [
                    "https://images.unsplash.com/photo-1500375592092-40eb2168fd21",
                    "https://images.unsplash.com/photo-1441974231531-c6227db76b6e"
                ],
                description: "Underwater adventures with magical sea creatures.",
                videoUrl: "https://www.youtube.com/embed/mq0xJxOTiYo",
                keywords: ["Ocean", "Kids", "Adventure"],
            },
            {
                _id: "6",
                title: "Dino Planet",
                genre: "Kids / Fantasy",
                thumbnail: "https://images.unsplash.com/photo-1601758123927-196f6b47f503",
                images: [
                    "https://images.unsplash.com/photo-1520857014576-2c4f4c972b57",
                    "https://images.unsplash.com/photo-1535930891776-0c2df1c3f4b8"
                ],
                description: "Friendly dinosaurs explore their vast kingdom.",
                videoUrl: "https://www.youtube.com/embed/9GxwVyXTlFc",
                keywords: ["Dinosaurs", "Kids"],
            },
            {
                _id: "7",
                title: "Magic Forest",
                genre: "Fantasy",
                thumbnail: "https://images.unsplash.com/photo-1469474968028-56623f02e42e",
                images: [
                    "https://images.unsplash.com/photo-1502082553048-f009c37129b9",
                    "https://images.unsplash.com/photo-1500375592092-40eb2168fd21"
                ],
                description: "A forest full of magical mysteries and creatures.",
                videoUrl: "https://www.youtube.com/embed/aqz-KE-bpKQ",
                keywords: ["Forest", "Magic"],
            },
            {
                _id: "8",
                title: "Super Kids",
                genre: "Action / Kids",
                thumbnail: "https://images.unsplash.com/photo-1520975918318-3ffb4e60dcae",
                images: [
                    "https://images.unsplash.com/photo-1485206412256-701ccc5b93ca",
                    "https://images.unsplash.com/photo-1496467115032-c504ef76521b"
                ],
                description: "Super-powered kids saving the world in fun ways.",
                videoUrl: "https://www.youtube.com/embed/sNPnbI1arSE",
                keywords: ["Kids", "Superhero"],
            },
            {
                _id: "9",
                title: "Alien Buddies",
                genre: "Comedy / Kids",
                thumbnail: "https://images.unsplash.com/photo-1543852786-1cf6624b9987",
                images: [
                    "https://images.unsplash.com/photo-1518674660708-9acedecb5f47",
                    "https://images.unsplash.com/photo-1535223289827-42f1e9919769"
                ],
                description: "Cute aliens trying to understand Earth life.",
                videoUrl: "https://www.youtube.com/embed/aqz-KE-bpKQ",
                keywords: ["Aliens", "Comedy"],
            },
            {
                _id: "10",
                title: "Rocket Explorers",
                genre: "Sci-fi",
                thumbnail: "https://images.unsplash.com/photo-1446776653964-20c1d3a81b06",
                images: [
                    "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa",
                    "https://images.unsplash.com/photo-1447433819943-74a20887a81e"
                ],
                description: "Exploring deep space in high-tech rockets.",
                videoUrl: "https://www.youtube.com/embed/RK1K2bCg4J8",
                keywords: ["Space", "Rockets"],
            },
            {
                _id: "11",
                title: "Cute Pets Club",
                genre: "Kids / Animals",
                thumbnail: "https://images.unsplash.com/photo-1517841905240-472988babdf9",
                images: [
                    "https://images.unsplash.com/photo-1517423440428-a5a00ad493e8",
                    "https://images.unsplash.com/photo-1507149833265-60c372daea22"
                ],
                description: "Adorable pets doing adorable things.",
                videoUrl: "https://www.youtube.com/embed/9No-FiEInLA",
                keywords: ["Pets", "Kids"],
            },
            {
                _id: "12",
                title: "Wildlife Heroes",
                genre: "Adventure / Nature",
                thumbnail: "https://images.unsplash.com/photo-1484406566174-9da000fda645",
                images: [
                    "https://images.unsplash.com/photo-1484406566174-9da000fda645",
                    "https://images.unsplash.com/photo-1517849845537-4d257902454a"
                ],
                description: "Kids helping animals in forests, mountains, and jungles.",
                videoUrl: "https://www.youtube.com/embed/DiTECkLZ8HM",
                keywords: ["Wildlife", "Kids"],
            },
            {
                _id: "13",
                title: "Future City",
                genre: "Sci-Fi",
                thumbnail: "https://images.unsplash.com/photo-1509027571958-813b296dc4a8",
                images: [
                    "https://images.unsplash.com/photo-1490818387583-1baba5e638af",
                    "https://images.unsplash.com/photo-1526481280691-9c5a1d556d15"
                ],
                description: "A futuristic city filled with dazzling technology.",
                videoUrl: "https://www.youtube.com/embed/aqz-KE-bpKQ",
                keywords: ["Future", "City"],
            },
            {
                _id: "14",
                title: "Anime Legends",
                genre: "Action / Anime",
                thumbnail: "https://images.unsplash.com/photo-1546443046-ed1ce6ffd1ab",
                images: [
                    "https://images.unsplash.com/photo-1517976487492-5750f3195933",
                    "https://images.unsplash.com/photo-1520974728054-6da4d2a1cc7b"
                ],
                description: "Epic anime battles and legendary heroes.",
                videoUrl: "https://www.youtube.com/embed/YoHD9XEInc0",
                keywords: ["Anime", "Action"],
            },
            {
                _id: "15",
                title: "Adventure Kids",
                genre: "Adventure",
                thumbnail: "https://images.unsplash.com/photo-1495283514147-53215e5b1e07",
                images: [
                    "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c",
                    "https://images.unsplash.com/photo-1479030160180-b1860951d696"
                ],
                description: "Kids exploring mysterious lands and solving puzzles.",
                videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
                keywords: ["Adventure", "Kids"],
            }

            // Continue adding more if needed...

        ]);
    }, []);

    return (
        <div className="max-w-7xl mx-auto p-6">

            <h1 className="text-3xl font-bold mb-6">Featured Products</h1>

            {/* PRODUCT GRID */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
                {products.map((p) => (
                    <div
                        key={p._id}
                        className="bg-white rounded-xl shadow hover:shadow-xl transition border overflow-hidden"
                    >
                        {/* VIDEO PREVIEW */}
                        <div className="w-full aspect-video bg-black overflow-hidden">
                            <iframe
                                src={`${p.videoUrl}?autoplay=0&mute=1`}
                                className="w-full h-full"
                                allowFullScreen
                            ></iframe>
                        </div>

                        {/* CONTENT */}
                        <div className="p-4">
                            <h2 className="text-xl font-bold">{p.title}</h2>
                            <p className="text-sm text-gray-600">{p.genre}</p>

                            {/* SHORT DESCRIPTION */}
                            <p className="mt-3 text-gray-700 text-sm line-clamp-3">
                                {p.description}
                            </p>

                            {/* KEYWORDS */}
                            <div className="mt-4 flex flex-wrap gap-2">
                                {p.keywords.slice(0, 3).map((k, i) => (
                                    <span
                                        key={i}
                                        className="text-xs bg-gray-100 px-3 py-1 rounded-full"
                                    >
                                        #{k}
                                    </span>
                                ))}
                            </div>

                            <Link to={`/product/${p._id}`}>
                                <button className="mt-4 w-full bg-purple-600 hover:bg-purple-700 text-white py-2 rounded">
                                    View Details
                                </button>
                            </Link>
                        </div>
                    </div>
                ))}
            </div>
        </div>
        
    );
}