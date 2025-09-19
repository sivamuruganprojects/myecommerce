import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { logout } from "../features/auth/authSlice";
import axiosInstance from "../utils/axiosInstance";
import "../css/login.css"; // reuse existing styles
import userPhoto from "../assets/myphoto.jpeg";

export default function MyAccount() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const userId = useSelector((state) => state.auth.userId);
  const token = useSelector((state) => state.auth.token);

  const [userInfo, setUserInfo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showChangePassword, setShowChangePassword] = useState(false);
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // Redirect if not logged in
  useEffect(() => {
    if (!token) {
      navigate("/");
      return;
    }

    const fetchUserInfo = async () => {
      try {
        const res = await axiosInstance.get(`/auth/me?user_id=${userId}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setUserInfo(res.data);
        setLoading(false);
      } catch (error) {
        console.error(error);
        alert(error.response?.data?.msg || "Failed to fetch user info");
        setLoading(false);
      }
    };

    fetchUserInfo();
  }, [token, userId, navigate]);

  const handleLogout = () => {
    if (window.confirm("Are you sure you want to logout?")) {
      dispatch(logout());
      navigate("/login");
    }
  };

  const handleChangePasswordSubmit = async (e) => {
    e.preventDefault();

    // Password validations
    if (oldPassword.length < 8) {
      alert("Old password must be at least 8 characters long");
      return;
    }
    if (newPassword.length < 8) {
      alert("New password must be at least 8 characters long");
      return;
    }
    if (newPassword !== confirmPassword) {
      alert("New password and confirm password do not match");
      return;
    }

    try {
      const res = await axiosInstance.put(
        "/auth/change-password",
        {
          user_id: Number(userId),
          old_password: oldPassword,
          new_password: newPassword,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      alert(res.data.msg); // success message from backend
      setOldPassword("");
      setNewPassword("");
      setConfirmPassword("");
      setShowChangePassword(false);
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.msg || error.response?.data?.detail || "Failed to change password");
    }
  };

  if (loading) return <p>Loading...</p>;
  if (!userInfo) return <p>User information not found.</p>;

  return (
    <div className="login-page">
      <div className="login">
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: '20px' }}>
          <img
            src={userPhoto}
            alt="User Avatar"
            style={{
              width: '50px',
              height: '50px',
              borderRadius: '50%',
              marginRight: '15px',
              objectFit: 'cover'
            }}
          />
          <h2 style={{ margin: '0' }}>My Account</h2>
        </div>

        <div className="account-info">
          <p><strong>User ID:</strong> {userInfo.user_id}</p>
          <p><strong>Username:</strong> {userInfo.username}</p>
          <p><strong>Email:</strong> {userInfo.email}</p>
          <p><strong>Full Name:</strong> {userInfo.full_name || "-"}</p>
          <p><strong>Role:</strong> {userInfo.role}</p>
          <p><strong>Phone:</strong> {userInfo.phone_number || "-"}</p>
          <p><strong>Address:</strong> {userInfo.address || "-"}</p>
        </div>

        <div className="button-group">
          <button className="btn" onClick={handleLogout}>Logout</button>
          <button className="btn" onClick={() => setShowChangePassword(!showChangePassword)}>
            {showChangePassword ? "Cancel" : "Change Password"}
          </button>
        </div>

        {showChangePassword && (
          <form className="change-password-form" onSubmit={handleChangePasswordSubmit}>
            <div className="text_area">
              <input
                type="password"
                placeholder="Old Password"
                value={oldPassword}
                onChange={(e) => setOldPassword(e.target.value)}
                className="text_input"
                required
              />
            </div>
            <div className="text_area">
              <input
                type="password"
                placeholder="New Password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="text_input"
                required
              />
            </div>
            <div className="text_area">
              <input
                type="password"
                placeholder="Confirm New Password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="text_input"
                required
              />
            </div>
            <input type="submit" value="Update Password" className="btn" />
          </form>
        )}
      </div>
    </div>
  );
}
