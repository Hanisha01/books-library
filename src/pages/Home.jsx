import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { getPopularBooks } from "../services/bookservice";
import BookCard from "../components/BookCard";

function Home() {
  const [popularBooks, setPopularBooks] = useState([]);

  useEffect(() => {
    async function fetchPopular() {
      const books = await getPopularBooks();
      setPopularBooks(books);
    }
    fetchPopular();
  }, []);

  return (
    <div style={{ paddingBottom: "60px" }}>
      <div className="details" style={{ textAlign: "center", marginTop: "10vh", padding: "80px 40px" }}>
        <h1 style={{ fontSize: "4rem", marginBottom: "20px" }}>Welcome to the Book Store</h1>
        <p style={{ fontSize: "1.4rem", marginBottom: "40px", color: "var(--text-muted)", maxWidth: "800px", margin: "0 auto 40px" }}>
          Discover captivating new reads, curate your personal library, and track your reading journey with our elegant platform.
        </p>
        <Link to="/books" className="add-btn" style={{ fontSize: "1.2rem", padding: "18px 40px", borderRadius: "30px", boxShadow: "0 10px 20px rgba(0,0,0,0.2)" }}>
          Explore Books
        </Link>
      </div>

      <div style={{ padding: "0 5%", marginTop: "40px" }}>
        <h2 style={{ fontSize: "2.5rem", marginBottom: "30px", borderBottom: "2px solid var(--border)", paddingBottom: "10px", color: "var(--text)" }}>🔥 Trending & Popular Books</h2>
        {popularBooks.length > 0 ? (
          <div className="destinations">
            {popularBooks.map((book) => (
              <BookCard key={book.id} book={book} onDelete={() => {}} hideControls={true} />
            ))}
          </div>
        ) : (
          <p>Loading popular books...</p>
        )}
      </div>
    </div>
  );
}

export default Home;
