import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

export default function ProductDetails() {
    const { id } = useParams();
    const [p, setP] = useState(null);

    useEffect(() => {
        const dummy = JSON.parse(localStorage.getItem("dummyProducts"));
        const found = dummy?.find((item) => item._id === id);
        setP(found);
    }, [id]);

    if (!p) return <div className="p-6">Loading...</div>;

    return (
        <div className="max-w-7xl mx-auto p-6 grid grid-cols-1 lg:grid-cols-3 gap-10">

            {/* LEFT SIDE — Video + Images */}
            <div className="lg:col-span-1">
                {/* Video Section */}
                <div className="w-full aspect-video bg-black rounded-lg overflow-hidden">
                    <iframe
                        src={`${p.videoUrl}?autoplay=0&mute=0`}
                        className="w-full h-full"
                        frameBorder="0"
                        allowFullScreen
                    ></iframe>
                </div>

                {/* Carousel */}
                <div className="mt-4">
                    <Swiper spaceBetween={10} slidesPerView={3}>
                        {p.images.map((img, i) => (
                            <SwiperSlide key={i}>
                                <img
                                    src={img}
                                    className="w-full h-24 object-cover rounded-lg border"
                                />
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>
            </div>

            {/* RIGHT SIDE — Product Details */}
            <div className="lg:col-span-2">
                <h2 className="text-gray-600 text-sm font-semibold">ultragreen studio</h2>

                <h1 className="text-3xl font-bold mt-1">
                    {p.title} <span className="text-gray-500 text-xl">| Animation</span>
                </h1>

                <div className="mt-5 space-y-3 text-gray-700">
                    <div className="flex">
                        <p className="font-semibold w-40">Detailed Genre:</p>
                        <p>{p.genre}</p>
                    </div>

                    <div className="flex">
                        <p className="font-semibold w-40">Content Type:</p>
                        <p>2D Animation</p>
                    </div>

                    <div className="flex">
                        <p className="font-semibold w-40">Target Age:</p>
                        <p>Kids</p>
                    </div>

                    <div className="flex">
                        <p className="font-semibold w-40">Production Stage:</p>
                        <p>In Production</p>
                    </div>

                    <div className="flex">
                        <p className="font-semibold w-40">Quantity:</p>
                        <p>11 min × 2 Episodes</p>
                    </div>

                    <div className="flex items-start">
                        <p className="font-semibold w-40">Keywords:</p>
                        <div className="flex flex-wrap gap-2">
                            {p.keywords?.map((k, i) => (
                                <span
                                    key={i}
                                    className="bg-gray-100 px-3 py-1 text-sm rounded-full"
                                >
                                    #{k}
                                </span>
                            ))}
                        </div>
                    </div>

                    <button className="mt-4 bg-orange-500 text-white px-6 py-2 rounded text-lg">
                        Contact Now
                    </button>
                </div>
            </div>

            {/* BOTTOM — Description Tabs */}
            <div className="col-span-3 mt-10">
                <div className="border-b flex">
                    <button className="px-6 py-3 border-b-4 border-purple-600 font-semibold text-purple-600">
                        Description
                    </button>
                    <button className="px-6 py-3 text-gray-700 hover:text-purple-700">
                        Company Information
                    </button>
                </div>

                <p className="mt-6 text-gray-700 leading-relaxed text-lg">
                    {p.description}
                </p>
            </div>
        </div>
    );
}