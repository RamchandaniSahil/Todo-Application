export const getAllProducts = () => {
    return fetch("https://dummyjson.com/products?limit=1000");
};

export const getProductById = (productId) => {
    return fetch(`https://dummyjson.com/products/${productId}`);
};

export const updateProduct = (productId, productData) => {
    return fetch(`https://dummyjson.com/products/${productId}`, {
        method: "PUT" /* or PATCH */,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(productData),
    });
};

export const createProduct = (productData) => {
    return fetch("https://dummyjson.com/products/add", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(productData),
    });
};

export const deleteProduct = (productId) => {
    return fetch(`https://dummyjson.com/products/${productId}`, {
        method: "DELETE",
    });
};

export const getProductCategoriesList = () => {
    return fetch("https://dummyjson.com/products/category-list");
};
