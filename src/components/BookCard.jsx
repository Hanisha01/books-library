import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addToList } from "../features/readingListSlice";

function BookCard({ book, onDelete, hideControls }) {
  const dispatch = useDispatch();

  return (
    <div className="card">
      <img src={book.image} alt={book.title} />
      <h3>{book.title}</h3>
      <p>{book.author}</p>
      <p>{book.genre}</p>

      <div className="card-actions">
        <Link to={`/books/${book.id}`} className="view-btn">View</Link>
        <button onClick={() => dispatch(addToList(book))} className="view-btn" style={{ background: "var(--success)" }}>Add to List</button>
      </div>
      {!hideControls && (
        <div className="card-actions" style={{ marginTop: 0, paddingTop: 0 }}>
          <Link to={`/edit-book/${book.id}`} className="edit-btn">Edit</Link>
          <button onClick={() => onDelete(book.id)} className="delete-btn">Delete</button>
        </div>
      )}
    </div>
  );
}

export default BookCard;