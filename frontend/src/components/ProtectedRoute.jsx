import React from "react";
import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children }) {
  const token = useSelector((state) => state.auth.token);
  const userId = useSelector((state) => state.auth.userId); // 👈 get from Redux

  if (!token || !userId) {
    return <Navigate to="/" replace />;
  }

  return children;
}
