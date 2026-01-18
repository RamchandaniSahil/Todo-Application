import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { deleteProduct, getProductById } from "../api/product";
import { Link, useNavigate, useParams } from "react-router";
import { useSelector } from "react-redux";

function ProductDetails() {
    const [data, setData] = useState({});
    const [loading, setLoading] = useState(false);
    const user = useSelector((state) => state.auth.user);

    const { id } = useParams();

    const navigate = useNavigate();

    useEffect(() => {
        getProductById(id)
            .then((res) => res.json())
            .then((product) => {
                setData(product);
            });
    }, []);

    const handleDelete = () => {
        setLoading(true);
        deleteProduct(id)
            .then((res) => res.json())
            .then((data) => {
                setLoading(false);
                navigate("/");
            });
    };

    return (
        <>
            <Navbar />
            <section>
                <div className="py-8 px-4 mx-auto max-w-2xl lg:py-16 mt-10">
                    <div>
                        <div>
                            {data.images && (
                                <img src={data.images[0]} alt={data.title} />
                            )}
                        </div>
                        <div>
                            {/* Title */}
                            <h2 className="mb-2 text-xl font-semibold leading-none text-gray-900 md:text-2xl">
                                {data.title}
                            </h2>

                            {/* Price */}
                            <p className="mb-4 text-xl font-extrabold leading-none text-gray-900 md:text-2xl">
                                ${data.price}
                            </p>

                            {/* Details */}
                            <dl>
                                <dt className="mb-2 font-semibold leading-none text-gray-900">
                                    Details
                                </dt>
                                <dd className="mb-4 font-light text-gray-500 sm:mb-5">
                                    {data.description}
                                </dd>
                            </dl>

                            {/* Meta */}
                            <dl className="flex items-center space-x-6">
                                <div>
                                    <dt className="mb-2 font-semibold leading-none text-gray-900">
                                        Category
                                    </dt>
                                    <dd className="mb-4 font-light text-gray-500 sm:mb-5">
                                        {data.category}
                                    </dd>
                                </div>

                                <div>
                                    <dt className="mb-2 font-semibold leading-none text-gray-900">
                                        Brand
                                    </dt>
                                    <dd className="mb-4 font-light text-gray-500 sm:mb-5">
                                        {data.brand}
                                    </dd>
                                </div>

                                <div>
                                    <dt className="mb-2 font-semibold leading-none text-gray-900">
                                        Rating
                                    </dt>
                                    <dd className="mb-4 font-light text-gray-500 sm:mb-5">
                                        {data.rating}
                                    </dd>
                                </div>
                            </dl>
                        </div>
                    </div>

                    {/* Actions */}
                    {user && (
                        <div className="flex items-center space-x-4">
                            <Link
                                to={`/product/edit/${data.id}`}
                                className="inline-flex items-center px-5 py-2.5 text-sm font-medium
          text-white bg-blue-600 rounded-lg
          hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-300
        "
                            >
                                <svg
                                    aria-hidden="true"
                                    className="mr-1 -ml-1 w-5 h-5"
                                    fill="currentColor"
                                    viewBox="0 0 20 20"
                                >
                                    <path d="M17.414 2.586a2 2 0 00-2.828 0L7 10.172V13h2.828l7.586-7.586a2 2 0 000-2.828z" />
                                    <path
                                        fillRule="evenodd"
                                        d="M2 6a2 2 0 012-2h4a1 1 0 010 2H4v10h10v-4a1 1 0 112 0v4a2 2 0 01-2 2H4a2 2 0 01-2-2V6z"
                                        clipRule="evenodd"
                                    />
                                </svg>
                                Edit
                            </Link>

                            {loading ? (
                                <button
                                    type="submit"
                                    className="flex items-center justify-center text-white bg-red-400 hover:bg-red-400 focus:ring-4 focus:outline-none focus:ring-primary-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center cursor-not-allowed"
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
                                    onClick={handleDelete}
                                    type="button"
                                    className="inline-flex items-center px-5 py-2.5 text-sm font-medium
          text-white bg-red-600 rounded-lg
          hover:bg-red-700 focus:outline-none focus:ring-4 focus:ring-red-300
        "
                                >
                                    <svg
                                        aria-hidden="true"
                                        className="w-5 h-5 mr-1.5 -ml-1"
                                        fill="currentColor"
                                        viewBox="0 0 20 20"
                                    >
                                        <path
                                            fillRule="evenodd"
                                            d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z"
                                            clipRule="evenodd"
                                        />
                                    </svg>
                                    Delete
                                </button>
                            )}
                        </div>
                    )}
                </div>
            </section>
        </>
    );
}

export default ProductDetails;
