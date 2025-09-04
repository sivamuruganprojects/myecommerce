import React, { useState } from "react";
import axiosInstance from "../utils/axiosInstance";
import { useNavigate, Link } from "react-router-dom";
import "../css/login.css";

export default function Register() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      await axiosInstance.post(
        "/auth/register",
        { username, email, password }, // send JSON
        { headers: { "Content-Type": "application/json" } }
      );

      alert("Registration successful! Please login.");
      navigate("/");
    } catch (error) {
      console.error(error.response?.data || error.message);
      alert("Registration failed!");
    }
  };

  return (
    <div className="login-page">
      <div className="login">
        <h4>Register</h4>
        <form onSubmit={handleRegister}>
          <div className="text_area">
            <input
              type="text"
              placeholder="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="text_input"
              required
            />
          </div>

          <div className="text_area">
            <input
              type="email"
              placeholder="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="text_input"
              required
            />
          </div>

          <div className="text_area">
            <input
              type="password"
              placeholder="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="text_input"
              required
            />
          </div>

          <input type="submit" value="REGISTER" className="btn" />
        </form>

        <Link className="link" to="/">
          Back to Login
        </Link>
      </div>
    </div>
  );
}
