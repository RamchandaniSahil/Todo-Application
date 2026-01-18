import { useEffect, useState } from "react";
import { Outlet } from "react-router-dom";
import { generateNewAccessToken, getCurrentUser } from "./api/auth";
import { useDispatch } from "react-redux";
import { setUser } from "./store/authSlice";

function App() {
    const [isAppReady, setAppReady] = useState(true);
    const dispatch = useDispatch();

    useEffect(() => {
        getCurrentUser()
            .then((res) => res.json())
            .then((data) => {
                if (data.message) {
                    generateNewAccessToken()
                        .then((res) => res.json())
                        .then((tokens) => {
                            localStorage.setItem(
                                "accessToken",
                                tokens.accessToken,
                            );
                            localStorage.setItem(
                                "refreshToken",
                                tokens.refreshToken,
                            );
                            return getCurrentUser();
                        })
                        .then((res) => res.json())
                        .then((newData) => {
                            dispatch(setUser(newData));
                            setAppReady(true);
                        });
                    return;
                }
                setAppReady(true);
                dispatch(setUser(data));
            })
            .catch((err) => {
                console.error("Failed to fetch current user:", err);
                setAppReady(true);
            });
    }, []);

    if (!isAppReady)
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="flex flex-row space-x-16">
                    <div className="flex">
                        <div className="relative">
                            <div
                                className="w-12 h-12 rounded-full absolute
                            border-4 border-solid border-gray-200"
                            ></div>

                            <div
                                className="w-12 h-12 rounded-full animate-spin absolute
                            border-4 border-solid border-green-500 border-t-transparent"
                            ></div>
                        </div>
                    </div>
                </div>
            </div>
        );
    return (
        <>
            <div className="min-h-screen bg-gray-50 font-sans text-gray-900 overflow-x-hidden">
                <Outlet />
            </div>
        </>
    );
}

export default App;
