import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";

function BookDetails() {
 const { id } = useParams();
 const [book, setBook] = useState(null);

 useEffect(() => {
   getBook();
 }, []);

 async function getBook() {
   try {
     const response = await api.get(
       `/books/${id}`
     );
     setBook(response.data);
   } catch (error) {
     console.log(error);
   }
 }

 if (!book) return <h2>Loading...</h2>;

 return (
   <div className="details">
     <img
       src={book.image}
       alt={book.title}
     />
     <h1>{book.title}</h1>
     <h3>Author: {book.author}</h3>
     <p>{book.description}</p>

     <ul>
       <li>Genre: {book.genre}</li>
       <li>Language: {book.language}</li>
       <li>Published Year: {book.publishedYear}</li>
       <li>Pages: {book.pages}</li>
       <li>Rating: {book.rating}</li>
       <li>Price: ₹{book.price}</li>
     </ul>
   </div>
 );
}

export default BookDetails;
