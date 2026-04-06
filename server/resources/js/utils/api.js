import axios from "axios";

// Get CSRF token from meta tag
const getCsrfToken = () => {
    const token = document.querySelector('meta[name="csrf-token"]');
    return token ? token.content : "";
};

// Get auth token from localStorage, sessionStorage, or meta tag
const getAuthToken = () => {
    // Try localStorage first
    let token = localStorage.getItem("auth_token");
    if (token) return token;

    // Try sessionStorage
    token = sessionStorage.getItem("auth_token");
    if (token) return token;

    // Try from meta tag (if set during page render)
    const metaToken = document.querySelector('meta[name="auth-token"]');
    if (metaToken) return metaToken.content;

    return null;
};

// Store auth token for future requests
export const setAuthToken = (token) => {
    if (token) {
        localStorage.setItem("auth_token", token);
        apiClient.defaults.headers.common.Authorization = `Bearer ${token}`;
    } else {
        localStorage.removeItem("auth_token");
        delete apiClient.defaults.headers.common.Authorization;
    }
};

// Create axios instance
const apiClient = axios.create({
    baseURL: "/api",
    headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        "X-CSRF-TOKEN": getCsrfToken(),
    },
    withCredentials: true, // Enable sending cookies with requests
});

// Add auth token to every request
apiClient.interceptors.request.use((config) => {
    const token = getAuthToken();
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    // Always send CSRF token
    config.headers["X-CSRF-TOKEN"] = getCsrfToken();
    return config;
});

// Handle 401 responses by clearing token
apiClient.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            localStorage.removeItem("auth_token");
            sessionStorage.removeItem("auth_token");
        }
        return Promise.reject(error);
    },
);

// Cart API
export const cartAPI = {
    getCart: () => apiClient.get("/cart"),
    addToCart: (productId, quantity) =>
        apiClient.post("/cart", { product_id: productId, quantity }),
    updateCartItem: (cartId, quantity) =>
        apiClient.put(`/cart/${cartId}`, { quantity }),
    deleteCartItem: (cartId) => apiClient.delete(`/cart/${cartId}`),
};

// Checkout API
export const checkoutAPI = {
    checkout: (data) => apiClient.post("/checkout", data),
};

// Orders API
export const ordersAPI = {
    getOrders: (params = {}) => apiClient.get("/orders", { params }),
    getOrderDetail: (orderCode) => apiClient.get(`/orders/${orderCode}`),
    uploadPaymentProof: (orderCode, formData) =>
        apiClient.post(`/orders/${orderCode}/payment-proof`, formData, {
            headers: {
                "Content-Type": "multipart/form-data",
            },
        }),
};

// Rajaongkir API (Shipping)
export const shippingAPI = {
    getProvinces: () => apiClient.get("/rajaongkir/provinces"),
    getCities: (provinceId) =>
        apiClient.get(`/rajaongkir/cities/${provinceId}`),
    calculateCost: (destinationCityId, weight) =>
        apiClient.post("/rajaongkir/cost", {
            destination_city_id: destinationCityId,
            weight,
        }),
};

// User Address API
export const userAddressAPI = {
    getAddresses: () => apiClient.get("/user-addresses"),
    createAddress: (data) => apiClient.post("/user-addresses", data),
    updateAddress: (id, data) => apiClient.put(`/user-addresses/${id}`, data),
    deleteAddress: (id) => apiClient.delete(`/user-addresses/${id}`),
};

// User Detail API
export const userDetailAPI = {
    getUserDetail: () => apiClient.get("/user-detail"),
    updateUserDetail: (data) => apiClient.put("/user-detail", data),
};

export default apiClient;
