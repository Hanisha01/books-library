import { useSelector, useDispatch } from "react-redux";
import { removeFromList, updateStatus } from "../features/readingListSlice";
import { Link } from "react-router-dom";

function ReadingList() {
  const readingList = useSelector((state) => state.readingList);
  const dispatch = useDispatch();

  return (
    <>
      <h1>Your Reading List</h1>
      {readingList.length === 0 ? (
        <p>No books in your reading list yet.</p>
      ) : (
        <div className="destinations">
          {readingList.map((book) => (
            <div key={book.id} className="card">
              <img src={book.image} alt={book.title} />
              <h3>{book.title}</h3>
              <p>{book.author}</p>
              
              <div style={{ padding: "10px 20px" }}>
                <select 
                  value={book.status} 
                  onChange={(e) => dispatch(updateStatus({ id: book.id, status: e.target.value }))}
                  style={{ width: "100%", padding: "8px", borderRadius: "8px" }}
                >
                  <option value="Want to Read">Want to Read</option>
                  <option value="Currently Reading">Currently Reading</option>
                  <option value="Read">Read</option>
                </select>
              </div>

              <div className="card-actions">
                <Link to={`/books/${book.id}`} className="view-btn">View</Link>
                <button onClick={() => dispatch(removeFromList(book.id))} className="delete-btn">Remove</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
}

export default ReadingList;
