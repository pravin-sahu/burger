import apiClient from "./api";

export const fetchProducts = async () => {
  const res = await apiClient.get("/products");

  return res.data;
};
