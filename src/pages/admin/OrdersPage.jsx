// src/pages/admin/OrdersPage.jsx
import React, { useState } from "react";

const OrdersPage = () => {
  const [orders, setOrders] = useState([
    { id: 1, customer: "Rohan", product: "Laptop", quantity: 1, total: 50000, status: "Pending" },
    { id: 2, customer: "Amit", product: "Phone", quantity: 2, total: 40000, status: "Shipped" },
    { id: 3, customer: "Priya", product: "Headphones", quantity: 3, total: 6000, status: "Pending" },
  ]);

  // Update order status
  const updateStatus = (id, newStatus) => {
    setOrders(
      orders.map((o) =>
        o.id === id ? { ...o, status: newStatus } : o
      )
    );
  };

  return (
    <div>
      <h2>Manage Orders</h2>

      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ background: "#f0f0f0" }}>
            <th>ID</th>
            <th>Customer</th>
            <th>Product</th>
            <th>Quantity</th>
            <th>Total (₹)</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((o) => (
            <tr key={o.id}>
              <td>{o.id}</td>
              <td>{o.customer}</td>
              <td>{o.product}</td>
              <td>{o.quantity}</td>
              <td>{o.total}</td>
              <td>{o.status}</td>
              <td>
                {o.status !== "Completed" && o.status !== "Cancelled" && (
                  <>
                    <button 
                      onClick={() => updateStatus(o.id, "Shipped")}
                      style={{ marginRight: "5px", background: "#2196F3", color: "#fff" }}
                    >
                      Shipped
                    </button>
                    <button 
                      onClick={() => updateStatus(o.id, "Completed")}
                      style={{ marginRight: "5px", background: "#4CAF50", color: "#fff" }}
                    >
                      Completed
                    </button>
                    <button 
                      onClick={() => updateStatus(o.id, "Cancelled")}
                      style={{ background: "red", color: "#fff" }}
                    >
                      Cancel
                    </button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default OrdersPage;
