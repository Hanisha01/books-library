import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

function Navbar({ theme, toggleTheme }) {
  const user = JSON.parse(localStorage.getItem("user"));
  const readingListCount = useSelector(state => state.readingList.length);

  return (
    <nav>
      <Link to="/">Home</Link>
      <Link to="/books">Books</Link>
      <Link to="/reading-list">
        Reading List {readingListCount > 0 && <span style={{ background: "#ff4d4f", color: "white", borderRadius: "50%", padding: "2px 6px", fontSize: "12px", marginLeft: "5px" }}>{readingListCount}</span>}
      </Link>
      <Link to="/achievements">🏆 Achievements</Link>
      <button onClick={toggleTheme} className="theme-toggle">
        {theme === 'dark' ? '☀️' : '🌙'}
      </button>
      {!user && (
        <>
          <Link to="/register">Register</Link>
          <Link to="/login">Login</Link>
        </>
      )}
      {user && (
        <Link to="/logout">Logout</Link>
      )}
    </nav>
  );
}

export default Navbar;
