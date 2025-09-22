const API_URL = import.meta.env.VITE_API_BASE;

export async function getItems() {
  const response = await fetch(`${API_URL}/items`);
  return response.json();
}
