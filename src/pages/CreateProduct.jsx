import React, { useEffect, useState } from "react";
import { createProduct, getProductCategoriesList } from "../api/product";
import { Link, useNavigate } from "react-router";
import Navbar from "../components/Navbar";
import { useSelector } from "react-redux";

function CreateProduct() {
    const [categories, setCategories] = useState([]);
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({});
    const user = useSelector((state) => state.auth.user);

    const navigate = useNavigate();

    useEffect(() => {
        getProductCategoriesList()
            .then((res) => res.json())
            .then((categories) => {
                setCategories(categories);
            });
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setLoading(true);
        createProduct(formData)
            .then((res) => res.json())
            .then((data) => {
                setLoading(false);
                setMessage("Product created successfully");
                navigate(`/product/${data.id}`);
            });
    };

    return (
        <>
            <Navbar />
            {user ? (
                <section>
                    <div className="py-8 px-4 mx-auto max-w-2xl lg:py-16">
                        <h2 className="mb-4 text-xl font-bold text-gray-900">
                            Add a new product
                        </h2>

                        {message && (
                            <div
                                className="p-4 mb-4 text-sm text-white rounded-lg bg-green-500/80"
                                role="alert"
                            >
                                {message}
                            </div>
                        )}

                        <form onSubmit={handleSubmit}>
                            <div className="grid gap-4 sm:grid-cols-2 sm:gap-6">
                                {/* Product Name */}
                                <div className="sm:col-span-2">
                                    <label
                                        htmlFor="name"
                                        className="block mb-2 text-sm font-medium text-gray-900"
                                    >
                                        Product Name
                                    </label>
                                    <input
                                        type="text"
                                        id="name"
                                        placeholder="Type product name"
                                        required
                                        onChange={handleChange}
                                        className="w-full p-2.5 text-sm rounded-lg border
              bg-gray-50 text-gray-900 border-gray-300
              focus:ring-2 focus:ring-blue-500 focus:border-blue-500
            "
                                    />
                                </div>

                                {/* Brand */}
                                <div>
                                    <label
                                        htmlFor="brand"
                                        className="block mb-2 text-sm font-medium text-gray-900 "
                                    >
                                        Brand
                                    </label>
                                    <input
                                        type="text"
                                        id="brand"
                                        placeholder="Product brand"
                                        required
                                        onChange={handleChange}
                                        className="w-full p-2.5 text-sm rounded-lg border
              bg-gray-50 text-gray-900 border-gray-300
              focus:ring-2 focus:ring-blue-500 focus:border-blue-500
            "
                                    />
                                </div>

                                {/* Price */}
                                <div>
                                    <label
                                        htmlFor="price"
                                        className="block mb-2 text-sm font-medium text-gray-900"
                                    >
                                        Price
                                    </label>
                                    <input
                                        type="number"
                                        id="price"
                                        placeholder="$2999"
                                        required
                                        onChange={handleChange}
                                        className="w-full p-2.5 text-sm rounded-lg border
              bg-gray-50 text-gray-900 border-gray-300
              focus:ring-2 focus:ring-blue-500 focus:border-blue-500
            "
                                    />
                                </div>

                                {/* Category */}
                                <div>
                                    <label
                                        htmlFor="category"
                                        className="block mb-2 text-sm font-medium text-gray-900"
                                    >
                                        Category
                                    </label>
                                    <select
                                        id="category"
                                        onChange={handleChange}
                                        className="w-full p-2.5 text-sm rounded-lg border
              bg-gray-50 text-gray-900 border-gray-300
              focus:ring-2 focus:ring-blue-500 focus:border-blue-500
            "
                                    >
                                        <option value="">
                                            Select Category
                                        </option>
                                        {categories &&
                                            categories.map((category) => (
                                                <option
                                                    key={category}
                                                    value={category}
                                                >
                                                    {category}
                                                </option>
                                            ))}
                                    </select>
                                </div>

                                {/* Weight */}
                                <div>
                                    <label
                                        htmlFor="item-weight"
                                        className="block mb-2 text-sm font-medium text-gray-900"
                                    >
                                        Rating
                                    </label>
                                    <input
                                        type="number"
                                        id="item-weight"
                                        placeholder="5"
                                        required
                                        onChange={handleChange}
                                        className="w-full p-2.5 text-sm rounded-lg border
              bg-gray-50 text-gray-900 border-gray-300
              focus:ring-2 focus:ring-blue-500 focus:border-blue-500
            "
                                    />
                                </div>

                                {/* Description */}
                                <div className="sm:col-span-2">
                                    <label
                                        htmlFor="description"
                                        className="block mb-2 text-sm font-medium text-gray-900"
                                    >
                                        Description
                                    </label>
                                    <textarea
                                        id="description"
                                        rows={8}
                                        placeholder="Your description here"
                                        onChange={handleChange}
                                        className="w-full p-2.5 text-sm rounded-lg border
              bg-gray-50 text-gray-900 border-gray-300
              focus:ring-2 focus:ring-blue-500 focus:border-blue-500
            "
                                    />
                                </div>
                            </div>

                            {/* Submit */}
                            <div className="flex items-center gap-4 mt-4 sm:mt-6">
                                {loading ? (
                                    <button
                                        type="submit"
                                        className="flex items-center justify-center text-white bg-blue-400 hover:bg-blue-400 focus:ring-4 focus:outline-none focus:ring-primary-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center cursor-not-allowed"
                                    >
                                        <svg
                                            aria-hidden="true"
                                            role="status"
                                            className="w-4 h-4 me-2 text-white animate-spin"
                                            viewBox="0 0 100 101"
                                            fill="none"
                                            xmlns="http://www.w3.org/2000/svg"
                                        >
                                            <path
                                                d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z"
                                                fill="#E5E7EB"
                                            />
                                            <path
                                                d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z"
                                                fill="currentColor"
                                            />
                                        </svg>
                                        Loading...
                                    </button>
                                ) : (
                                    <button
                                        type="submit"
                                        className="inline-flex items-center px-5 py-2.5
          text-sm font-medium text-white
          bg-blue-600 rounded-lg
          hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-300
        "
                                    >
                                        Add product
                                    </button>
                                )}
                                <Link
                                    to="/"
                                    className="inline-flex items-center px-5 py-2.5 text-sm font-medium
            text-red-600 border border-red-600 rounded-lg
            hover:bg-red-600 hover:text-white
            focus:outline-none focus:ring-4 focus:ring-red-300 cursor-pointer
        "
                                >
                                    Cancel
                                </Link>
                            </div>
                        </form>
                    </div>
                </section>
            ) : (
                <div>Please login to edit products.</div>
            )}
        </>
    );
}

export default CreateProduct;
