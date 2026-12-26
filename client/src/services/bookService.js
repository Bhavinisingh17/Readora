
const API_URL = "http://localhost:5000/api/books";

export const getBooks = async () => {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error("Failed to fetch books");
  }

  const data = await response.json();

  return data.books;
};
