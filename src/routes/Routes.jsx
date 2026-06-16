import { Routes, Route } from "react-router-dom";

import Home from "../pages/Home";
import Books from "../pages/Books";
import BookDetails from "../pages/BookDetails";
import AddBook from "../pages/AddBook";
import EditBook from "../pages/EditBook";
import Register from "../pages/Register";
import Login from "../pages/Login";
import Logout from "../pages/Logout";
import ReadingList from "../pages/ReadingList";
import Achievements from "../pages/Achievements";
import ProtectedRoute from "./ProtectedRoute";

function AppRoutes() {
 return (
   <Routes>
     <Route
       path="/"
       element={<Home />}
     />

     <Route
       path="/books"
       element={<Books />}
     />
     <Route
       path="/reading-list"
       element={<ReadingList />}
     />
     <Route
       path="/achievements"
       element={<Achievements />}
     />
     <Route
       path="/add-book"
       element={
         <ProtectedRoute>
           <AddBook />
         </ProtectedRoute>
       }
     />
     <Route
       path="/edit-book/:id"
       element={<EditBook />}
     />

     <Route
       path="/books/:id"
       element={<BookDetails />}
     />
     <Route
       path="/register"
       element={<Register />}
     />
     <Route
       path="/login"
       element={<Login />}
     />
     <Route
       path="/logout"
       element={<Logout />}
     />
   </Routes>
 );
}

export default AppRoutes;
