const API_URL = "https://fakestoreapi.com";

export async function getProducts() {
  const response = await fetch(`${API_URL}/products`);
  if (!response.ok) throw new Error("Could not load products. Please try again.");
  return response.json();
}

export async function getCategories() {
  const response = await fetch(`${API_URL}/products/categories`);
  if (!response.ok) throw new Error("Could not load categories.");
  return response.json();
}