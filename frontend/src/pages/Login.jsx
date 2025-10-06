import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { loginSuccess } from "../features/auth/authSlice";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../utils/axiosInstance";
import "../css/login.css" // make sure your CSS is imported
import { jwtDecode } from "jwt-decode";  // <-- correct import for v4+
 // install with: npm install jwt-decode

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const token = useSelector((state) => state.auth.token); // check if logged in

  // Redirect if already logged in
  useEffect(() => {
    if (token) {
      navigate("/myaccount");
    }
  }, [token, navigate]);

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axiosInstance.post(
        "/auth/login",
        new URLSearchParams({ username, password }),
        { headers: { "Content-Type": "application/x-www-form-urlencoded" } }
      );

    const token = res.data.access_token;
    const decoded = jwtDecode(token); 
    // decoded will have { sub: "userId", username: "...", ... }

    dispatch(loginSuccess({ token, userId: decoded.userid }));  // send both
      navigate("/myaccount");
    } catch (error) {
      alert("Login failed! Check credentials.");
    }
  };

  return (
    <div className="login-page">
      <div className="login">
        <h4>Login</h4>
        <form onSubmit={handleLogin}>
          <div className="text_area">
            <input
              type="text"
              id="username"
              name="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="username"
              className="text_input"
              required
            />
          </div>

          <div className="text_area">
            <input
              type="password"
              id="password"
              name="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="password"
              className="text_input"
              required
            />
          </div>

          <input type="submit" value="LOGIN" className="btn" />
        </form>

        <a className="link" href="/signup">
          Sign Up
        </a>
        <br /><br />
        <a className="link" href="/contact">
          Contact Us
        </a>
      </div>
    </div>
  );
}
