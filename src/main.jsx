import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { store } from "./store/store";
import { Provider } from "react-redux";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./index.css";
import App from "./App.jsx";
import Login from "./pages/Login.jsx";
import Home from "./pages/Home.jsx";
import EditProduct from "./pages/EditProduct.jsx";
import CreateProduct from "./pages/CreateProduct.jsx";
import ProductDetails from "./pages/ProductDetails.jsx";

const router = createBrowserRouter([
    {
        path: "/",
        element: <App />,
        children: [
            {
                path: "/",
                element: <Home />,
            },
            {
                path: "/login",
                element: <Login />,
            },
            {
                path: "/product/edit/:id",
                element: <EditProduct />,
            },
            {
                path: "/product/create",
                element: <CreateProduct />,
            },
            {
                path: "/product/:id",
                element: <ProductDetails />,
            },
        ],
    },
]);

createRoot(document.getElementById("root")).render(
    <Provider store={store}>
        <StrictMode>
            <RouterProvider router={router} />
        </StrictMode>
    </Provider>,
);
