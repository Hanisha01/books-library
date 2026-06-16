import api from "./api";

export const getPopularBooks = async () => {
  try {
    const response = await api.get("/books");
    const books = response.data;
    // Return top 4 books by rating
    return books.sort((a, b) => b.rating - a.rating).slice(0, 4);
  } catch (error) {
    console.error("Error fetching popular books:", error);
    return [];
  }
};