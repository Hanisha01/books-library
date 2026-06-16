import { useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();

  const [user, setUser] = useState({
    name: "",
    email: "",
    password: ""
  });

  function handleChange(e) {
    setUser({
      ...user,
      [e.target.name]: e.target.value
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      const newUser = {
        id: String(Date.now()),
        ...user
      };

      await api.post("/users", newUser);
      navigate("/login");
    } catch (error) {
      console.error("Error registering user:", error);
      alert("Failed to store user in the database. Ensure json-server is running.");
    }
  }

  return (
    <div className='auth-container'>
      <div className='auth-card'>
        <h1>Register</h1>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            value={user.name}
            placeholder="Name"
            onChange={handleChange}
            required
          />
          <input
            type="email"
            name="email"
            value={user.email}
            placeholder="Email"
            onChange={handleChange}
            required
          />
          <input
            type="password"
            name="password"
            value={user.password}
            placeholder="Password"
            onChange={handleChange}
            required
          />
          <button className="auth-btn">
            Register
          </button>
        </form>
      </div>
    </div>
  );
}

export default Register;
