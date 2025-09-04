import React, { useEffect, useState } from "react";
import axiosInstance from "../utils/axiosInstance";

export default function Users() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    axiosInstance
      .get("/users/")
      .then((res) => setUsers(res.data))
      .catch((err) => console.error("Error fetching users:", err));
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">User List</h2>
      <ul className="space-y-2">
        {users.map((u) => (
          <li key={u.username} className="p-2 bg-gray-100 rounded">
            {u.full_name} ({u.role} {u.email})
          </li>
        ))}
      </ul>
    </div>
  );
}
