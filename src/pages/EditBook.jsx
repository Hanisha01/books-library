import { useEffect, useState } from "react";
import api from "../services/api";
import { useNavigate, useParams } from "react-router-dom";

function EditBook() {
 const { id } = useParams();
 const navigate = useNavigate();

 const [formData, setFormData] = useState({
   title: "",
   author: "",
   genre: "",
   image: "",
   description: ""
 });

 useEffect(() => {
   getBook();
 }, []);

 async function getBook() {
   const response = await api.get(`/books/${id}`);
   setFormData(response.data);
 }

 function handleChange(e) {
   setFormData({
     ...formData,
     [e.target.name]: e.target.value
   });
 }

 async function handleSubmit(e) {
   e.preventDefault();

   await api.put(
     `/books/${id}`,
     formData
   );

   navigate("/books");
 }

 return (
   <div className='form-container'>   
     <form onSubmit={handleSubmit}>
       <input
         type="text"
         name="title"
         value={formData.title}
         placeholder="Title"
         onChange={handleChange}
       />
       <input
         type="text"
         name="author"
         value={formData.author}
         placeholder="Author"
         onChange={handleChange}
       />
       <input
         type="text"
         name="genre"
         value={formData.genre}
         placeholder="Genre"
         onChange={handleChange}
       />
       <input
         type="text"
         name="image"
         value={formData.image}
         placeholder="Image URL"
         onChange={handleChange}
       />
       <textarea
         name="description"
         value={formData.description}
         placeholder="Description"
         onChange={handleChange}
       />
       <button className='submit-btn'>
         Update Book
       </button>
     </form>
   </div>
 );
}

export default EditBook;
