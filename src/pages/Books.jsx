import { useEffect, useState } from "react";
import api from "../services/api";
import BookCard from "../components/BookCard";
import { Link } from "react-router-dom";

function Books() {
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState("");
  const [genre, setGenre] = useState("All");
  const [sort, setSort] = useState("");

  useEffect(() => {
    getBooks();
  }, []);

  async function getBooks() {
    try {
      const response = await api.get("/books");
      setBooks(response.data);
    } catch (error) {
      console.log(error);
    }
  }

  async function deleteBook(id) {
    await api.delete(`/books/${id}`);
    setBooks(books.filter((book) => book.id !== id));
  }

  const clearFilters = () => {
    setSearch("");
    setGenre("All");
    setSort("");
  };

  const filteredBooks = books.filter((book) => {
    const searchMatch = book.title.toLowerCase().includes(search.toLowerCase());
    const genreMatch = genre === "All" || book.genre === genre;
    return searchMatch && genreMatch;
  });

  let finalBooks = [...filteredBooks];

  if (sort === "high") {
    finalBooks.sort((a, b) => b.price - a.price);
  }
  if (sort === "low") {
    finalBooks.sort((a, b) => a.price - b.price);
  }

  return (
    <>
      <h1>Popular Books</h1>
      <Link to="/add-book" className="add-btn">Add Book</Link>
      
      <div className="filters" style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Search by Title"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ padding: "10px", borderRadius: "8px", border: "1px solid #ccc" }}
        />
        <select value={genre} onChange={(e) => setGenre(e.target.value)} style={{ padding: "10px", borderRadius: "8px" }}>
          <option>All</option>
          <option>Fiction</option>
          <option>Fantasy</option>
          <option>Self Help</option>
          <option>Finance</option>
        </select>
        <select value={sort} onChange={(e) => setSort(e.target.value)} style={{ padding: "10px", borderRadius: "8px" }}>
          <option value="">Sort by Price</option>
          <option value="high">High To Low</option>
          <option value="low">Low To High</option>
        </select>
        {(search !== "" || genre !== "All" || sort !== "") && (
          <button onClick={clearFilters} style={{ padding: "10px 15px", borderRadius: "8px", border: "none", backgroundColor: "#ff4d4f", color: "white", cursor: "pointer" }}>
            Clear Filters
          </button>
        )}
      </div>

      <div className="destinations">
        {finalBooks.map((book) => (
          <BookCard key={book.id} book={book} onDelete={deleteBook} />
        ))}
      </div>
    </>
  );
}

export default Books;
