// src/pages/admin/UsersPage.jsx
import React, { useState } from "react";

const UsersPage = () => {
  const [users, setUsers] = useState([
    { id: 1, name: "Rohan", email: "rohan@example.com", status: "Active" },
    { id: 2, name: "Amit", email: "amit@example.com", status: "Blocked" },
    { id: 3, name: "Priya", email: "priya@example.com", status: "Active" },
  ]);

  // Toggle user status
  const toggleStatus = (id) => {
    setUsers(
      users.map((u) =>
        u.id === id ? { ...u, status: u.status === "Active" ? "Blocked" : "Active" } : u
      )
    );
  };

  return (
    <div>
      <h2>Manage Users</h2>

      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ background: "#f0f0f0" }}>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u.id}>
              <td>{u.id}</td>
              <td>{u.name}</td>
              <td>{u.email}</td>
              <td>{u.status}</td>
              <td>
                <button
                  onClick={() => toggleStatus(u.id)}
                  style={{
                    background: u.status === "Active" ? "red" : "green",
                    color: "#fff",
                    padding: "5px 10px",
                    border: "none",
                    borderRadius: "4px",
                  }}
                >
                  {u.status === "Active" ? "Block" : "Unblock"}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default UsersPage;
