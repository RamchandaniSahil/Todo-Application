export const login = ({ username, password }) => {
    return fetch("https://dummyjson.com/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            username: username,
            password: password,
            expiresInMins: 30,
        }),
    });
};

export const getCurrentUser = () => {
    const accessToken = localStorage.getItem("accessToken");
    if (!accessToken) {
        const refreshToken = localStorage.getItem("refreshToken");
        if (!refreshToken) {
            return Promise.reject("No tokens found");
        }
        // Here you would typically call a refresh token endpoint to get a new access token
        generateNewAccessToken()
            .then((res) => res.json())
            .then((data) => {
                if (data.accessToken && data.refreshToken) {
                    localStorage.setItem("accessToken", data.accessToken);
                    localStorage.setItem("refreshToken", data.refreshToken);
                    getCurrentUser();
                } else {
                    return null;
                }
            });
    }

    return fetch("https://dummyjson.com/auth/me", {
        method: "GET",
        headers: {
            Authorization: `Bearer ${accessToken}`,
        },
    });
};

export const generateNewAccessToken = () => {
    const refreshToken = localStorage.getItem("refreshToken");
    return fetch("https://dummyjson.com/auth/refresh", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            refreshToken: refreshToken, // Optional, if not provided, the server will use the cookie
            expiresInMins: 30, // optional (FOR ACCESS TOKEN), defaults to 60
        }),
    });
};
