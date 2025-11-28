// src/pages/admin/GalleryPage.jsx
import React, { useState } from "react";

const GalleryPage = () => {
  const [gallery, setGallery] = useState([
    { id: 1, title: "Nature", url: "https://via.placeholder.com/150", status: "Active" },
    { id: 2, title: "City", url: "https://via.placeholder.com/150", status: "Inactive" },
    { id: 3, title: "Animals", url: "https://via.placeholder.com/150", status: "Active" },
  ]);

  const [newImage, setNewImage] = useState({ title: "", url: "", status: "Active" });

  // Add new image
  const addImage = (e) => {
    e.preventDefault();
    const image = {
      id: gallery.length + 1,
      title: newImage.title,
      url: newImage.url,
      status: newImage.status,
    };
    setGallery([...gallery, image]);
    setNewImage({ title: "", url: "", status: "Active" });
  };

  // Delete image
  const deleteImage = (id) => {
    setGallery(gallery.filter((g) => g.id !== id));
  };

  // Toggle status
  const toggleStatus = (id) => {
    setGallery(
      gallery.map((g) =>
        g.id === id ? { ...g, status: g.status === "Active" ? "Inactive" : "Active" } : g
      )
    );
  };

  return (
    <div>
      <h2>Manage Gallery</h2>

      {/* Add Image Form */}
      <form onSubmit={addImage} style={{ marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Image Title"
          value={newImage.title}
          onChange={(e) => setNewImage({ ...newImage, title: e.target.value })}
          required
          style={{ marginRight: "10px", padding: "5px" }}
        />
        <input
          type="text"
          placeholder="Image URL"
          value={newImage.url}
          onChange={(e) => setNewImage({ ...newImage, url: e.target.value })}
          required
          style={{ marginRight: "10px", padding: "5px" }}
        />
        <select
          value={newImage.status}
          onChange={(e) => setNewImage({ ...newImage, status: e.target.value })}
          style={{ marginRight: "10px", padding: "5px" }}
        >
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>
        <button type="submit" style={{ padding: "5px 10px", background: "#4CAF50", color: "#fff" }}>
          Add Image
        </button>
      </form>

      {/* Gallery Table */}
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ background: "#f0f0f0" }}>
            <th>ID</th>
            <th>Title</th>
            <th>Preview</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {gallery.map((g) => (
            <tr key={g.id}>
              <td>{g.id}</td>
              <td>{g.title}</td>
              <td>
                <img src={g.url} alt={g.title} width="100" />
              </td>
              <td>{g.status}</td>
              <td>
                <button 
                  onClick={() => toggleStatus(g.id)}
                  style={{ marginRight: "5px", background: g.status === "Active" ? "orange" : "green", color: "#fff" }}
                >
                  {g.status === "Active" ? "Deactivate" : "Activate"}
                </button>
                <button 
                  onClick={() => deleteImage(g.id)}
                  style={{ background: "red", color: "#fff" }}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default GalleryPage;
