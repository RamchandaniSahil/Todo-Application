import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { deleteProduct, getAllProducts } from "../api/product";
import { Link } from "react-router";
import { useSelector } from "react-redux";

function Home() {
    const [data, setData] = useState({});
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);
    const user = useSelector((state) => state.auth.user);

    useEffect(() => {
        getAllProducts()
            .then((res) => res.json())
            .then((products) => {
                setData(products);
            });
    }, []);

    const handleDelete = () => {
        setLoading(true);
        deleteProduct()
            .then((res) => res.json())
            .then((data) => {
                setLoading(false);
                setMessage("Product deleted successfully");
                setTimeout(() => {
                    setMessage("");
                }, 3000);
            });
    };

    return (
        <>
            <div className="min-h-screen bg-gray-50 font-sans text-gray-900 overflow-x-hidden">
                <Navbar />
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="relative overflow-x-auto bg-white shadow-sm rounded-lg border border-gray-200 mt-20">
                        {message && (
                            <div
                                className="p-4 mb-4 text-sm text-white rounded-lg bg-red-500/80"
                                role="alert"
                            >
                                {message}
                            </div>
                        )}
                        <div class="p-4">
                            <label for="input-group-1" class="sr-only">
                                Search
                            </label>
                            <div>
                                <div class="inset-y-0 start-0 flex items-center ps-3">
                                    <Link
                                        to="/product/create"
                                        className="text-white bg-blue-600 hover:bg-blue-700 focus:ring-4 focus:outline-none focus:ring-primary-300 font-medium rounded-lg text-sm px-5 py-2.5  text-center cursor-pointer"
                                    >
                                        Create Product
                                    </Link>
                                </div>
                            </div>
                        </div>
                        <table className="w-full text-sm text-left text-gray-700">
                            <thead className="text-sm text-gray-700 bg-gray-50 border-b border-gray-200">
                                <tr>
                                    <th className="px-6 py-3">Product name</th>
                                    <th className="px-6 py-3">Brand</th>
                                    <th className="px-6 py-3">Category</th>
                                    <th className="px-6 py-3">Price</th>
                                    <th className="px-6 py-3">Rating</th>
                                    {user && (
                                        <th className="px-6 py-3">Action</th>
                                    )}
                                </tr>
                            </thead>
                            <tbody>
                                {data &&
                                    data.products &&
                                    data.products.map((data) => (
                                        <tr
                                            key={data.id}
                                            className="bg-white border-b border-gray-200 hover:bg-gray-50"
                                        >
                                            <th className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap">
                                                <Link
                                                    to={`/product/${data.id}`}
                                                    className="font-medium text-blue-600 hover:underline"
                                                >
                                                    {data.title}
                                                </Link>
                                            </th>
                                            <td className="px-6 py-4">
                                                {data.brand}
                                            </td>
                                            <td className="px-6 py-4">
                                                {data.category}
                                            </td>
                                            <td className="px-6 py-4">
                                                {data.price}
                                            </td>
                                            <td className="px-6 py-4">
                                                {data.rating}
                                            </td>
                                            {user && (
                                                <td className="px-6 py-4">
                                                    <Link
                                                        to={`/product/edit/${data.id}`}
                                                        className={`font-medium text-yellow-600 hover:underline ${loading ? "cursor-not-allowed" : "cursor-pointer"}`}
                                                        disabled={loading}
                                                    >
                                                        Edit
                                                    </Link>
                                                    <button
                                                        onClick={handleDelete}
                                                        className={`font-medium text-red-600 hover:underline ms-3 ${loading ? "cursor-not-allowed" : "cursor-pointer"}`}
                                                        disabled={loading}
                                                    >
                                                        Delete
                                                    </button>
                                                </td>
                                            )}
                                        </tr>
                                    ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
            ;
        </>
    );
}

export default Home;
