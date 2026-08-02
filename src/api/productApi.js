import api from "./axios";

export const getProducts = async () => { 
    const response = await api.get("/products?limit=194");
    return response.data.products;
};

export const getProductById = async (id) => {
    const response = await api.get(`/products/${id}`);
    return response.data;
};

export const getCategories = async () => {
  const response = await api.get("/products/categories");
  return response.data;
};