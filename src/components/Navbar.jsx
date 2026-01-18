import React from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router";

function Navbar() {
    const user = useSelector((state) => state.auth.user);
    return (
        <>
            <header className="fixed w-full z-20 top-0 start-0">
                <nav className="bg-neutral-primary">
                    <div className="flex flex-wrap justify-between items-center mx-auto max-w-screen-xl p-4">
                        <Link
                            to="/"
                            className="flex items-center space-x-3 rtl:space-x-reverse"
                        >
                            <span className="self-center text-xl text-heading font-semibold whitespace-nowrap">
                                Navbar
                            </span>
                        </Link>
                        <div className="flex items-center space-x-6 rtl:space-x-reverse">
                            {user ? (
                                <button
                                    type="button"
                                    className="flex text-sm bg-neutral-primary rounded-full md:me-0 focus:ring-4 focus:ring-neutral-tertiary"
                                    id="user-menu-button"
                                    aria-expanded="false"
                                    data-dropdown-toggle="user-dropdown"
                                    data-dropdown-placement="bottom"
                                >
                                    <span className="sr-only">
                                        Open user menu
                                    </span>
                                    <img
                                        className="w-8 h-8 rounded-full"
                                        src={user.image}
                                        alt="user photo"
                                    />
                                </button>
                            ) : (
                                <Link
                                    to="/login"
                                    className="w-full text-white bg-blue-600 hover:bg-blue-700 focus:ring-4 focus:outline-none focus:ring-primary-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center cursor-pointer"
                                >
                                    Login
                                </Link>
                            )}
                        </div>
                    </div>
                </nav>
            </header>
        </>
    );
}

export default Navbar;
