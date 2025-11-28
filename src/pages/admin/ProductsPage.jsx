import React, { useState, useEffect } from 'react';
import '../../styles/AdminDashboard.css'; // Import Admin Dashboard CSS for shared styles

// --- Helper Functions for localStorage (Persistence) ---

const getProducts = () => {
    try {
        const products = localStorage.getItem('products');
        return products ? JSON.parse(products) : [];
    } catch (e) {
        console.error("Error retrieving products:", e);
        return [];
    }
};

const saveProducts = (products) => {
    localStorage.setItem('products', JSON.stringify(products));
};

// --- Product Page Component ---

const ProductsPage = () => {
    const [products, setProducts] = useState(getProducts);
    const [formData, setFormData] = useState({ 
        id: null, 
        name: '', 
        price: '', 
        stock: '', 
        description: '', 
        imageUrl: '' 
    });
    const [isEditing, setIsEditing] = useState(false);
    const [message, setMessage] = useState('');

    useEffect(() => {
        saveProducts(products);
    }, [products]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const resetForm = () => {
        setFormData({ id: null, name: '', price: '', stock: '', description: '', imageUrl: '' });
        setIsEditing(false);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setMessage('');

        if (!formData.name || !formData.price || !formData.stock || !formData.description) {
            setMessage('❌ Please fill in all required fields.');
            return;
        }

        let updatedProducts;
        const productData = {
            ...formData,
            price: parseFloat(formData.price),
            stock: parseInt(formData.stock),
            imageUrl: formData.imageUrl || 'https://via.placeholder.com/100',
        };

        if (isEditing) {
            // --- UPDATE Logic ---
            updatedProducts = products.map(p => 
                p.id === productData.id ? productData : p
            );
            setMessage(`✅ Product "${productData.name}" updated successfully!`);
        } else {
            // --- CREATE Logic ---
            const newProduct = { 
                ...productData, 
                id: Date.now() 
            };
            updatedProducts = [...products, newProduct];
            setMessage(`✅ Product "${newProduct.name}" added successfully!`);
        }

        setProducts(updatedProducts);
        resetForm();
    };

    const handleEdit = (product) => {
        setFormData({
            ...product,
            price: product.price.toString(),
            stock: product.stock.toString(),
        });
        setIsEditing(true);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleDelete = (id, name) => {
        if (!window.confirm(`Are you sure you want to delete product: ${name}? This action cannot be undone.`)) return;
        
        setProducts(products.filter(p => p.id !== id));
        setMessage(`🗑️ Product "${name}" deleted.`);
        
        // If we are deleting the product currently being edited, reset the form
        if (formData.id === id) resetForm();
        
        setTimeout(() => setMessage(''), 3000);
    };

    return (
        <div className="container mt-4">
            <h3 className="mb-4">{isEditing ? 'Edit Product' : 'Add New Product'}</h3>
            
            {message && <div className={`alert ${message.startsWith('❌') ? 'alert-danger' : 'alert-info'}`}>{message}</div>}

            {/* --- Product Form --- */}
            <form onSubmit={handleSubmit} className="mb-5 p-4 border rounded shadow-sm bg-white">
                <div className="row g-3">
                    {/* Name, Price, Stock Row */}
                    <div className="col-md-5">
                        <label className="form-label">Product Name</label>
                        <input type="text" className="form-control" name="name" value={formData.name} onChange={handleChange} required />
                    </div>
                    <div className="col-md-3">
                        <label className="form-label">Price (₹)</label>
                        <input type="number" step="0.01" className="form-control" name="price" value={formData.price} onChange={handleChange} required />
                    </div>
                    <div className="col-md-4">
                        <label className="form-label">Stock Level</label>
                        <input type="number" className="form-control" name="stock" value={formData.stock} onChange={handleChange} required />
                    </div>

                    {/* Description Row */}
                    <div className="col-12">
                        <label className="form-label">Description</label> 
                        <textarea className="form-control" name="description" rows="3" value={formData.description} onChange={handleChange} required></textarea>
                    </div>

                    {/* Image URL Row */}
                    <div className="col-12">
                        <label className="form-label">Photo Upload (Image URL)</label> 
                        <input 
                            type="url"
                            className="form-control"
                            name="imageUrl"
                            value={formData.imageUrl}
                            onChange={handleChange}
                            placeholder="Paste image URL here (e.g., https://example.com/photo.jpg)"
                        />
                         {formData.imageUrl && (
                            <div className="mt-2">
                                <img src={formData.imageUrl} alt="Product Preview" style={{ maxWidth: '100px', maxHeight: '100px', objectFit: 'cover', border: '1px solid #ddd' }} />
                            </div>
                        )}
                    </div>

                    {/* Actions Row */}
                    <div className="col-12 d-flex justify-content-between"> {/* Changed to justify-content-between */}
                        
                        {/* 💡 NEW: Delete button displayed only during editing */}
                        {isEditing && (
                            <button 
                                type="button" 
                                className="btn btn-danger"
                                onClick={() => handleDelete(formData.id, formData.name)}
                            >
                                Delete Product
                            </button>
                        )}
                        
                        <div className={`d-flex ${isEditing ? '' : 'w-100 justify-content-end'}`}>
                            <button type="submit" className={`btn ${isEditing ? 'btn-success' : 'btn-primary'} me-2 ${!isEditing ? 'w-100' : ''}`}>
                                {isEditing ? 'Save Changes' : 'Add Product'}
                            </button>
                            {isEditing && (
                                <button type="button" className="btn btn-secondary" onClick={resetForm}>
                                    Cancel Edit
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            </form>

            {/* --- Product List (READ) --- */}
            <h3 className="mb-4">Current Inventory ({products.length})</h3>
            
            {products.length === 0 ? (
                <div className="alert alert-warning">No products in inventory. Add one above!</div>
            ) : (
                <div className="table-responsive">
                    <table className="table table-striped table-hover align-middle">
                        <thead>
                            <tr>
                                <th>Photo</th>
                                <th>ID</th>
                                <th>Name</th>
                                <th>Price (₹)</th>
                                <th>Stock</th>
                                <th>Description</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {products.map((p) => (
                                <tr key={p.id}>
                                    <td>
                                        <img 
                                            src={p.imageUrl} 
                                            alt={p.name} 
                                            style={{ width: '50px', height: '50px', objectFit: 'cover', borderRadius: '4px' }} 
                                        />
                                    </td>
                                    <td>{p.id}</td>
                                    <td>{p.name}</td>
                                    <td>{p.price.toFixed(2)}</td>
                                    <td>{p.stock}</td>
                                    <td style={{ maxWidth: '200px', fontSize: '0.9em' }}>{p.description}</td>
                                    <td>
                                        <button className="btn btn-sm btn-outline-info me-2" onClick={() => handleEdit(p)}>Edit</button>
                                        {/* Original Delete button remains here for convenience */}
                                        <button className="btn btn-sm btn-danger" onClick={() => handleDelete(p.id, p.name)}>Delete</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default ProductsPage;