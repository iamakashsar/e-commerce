import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useFavorites } from '../contexts/FavoritesContext.jsx';
import { toast } from 'react-toastify'; // npm install react-toastify
import 'react-toastify/dist/ReactToastify.css';

// Card for each favorite item
const FavoriteItemCard = ({ product, listName }) => {
    const { removeItemFromFavoriteList } = useFavorites();
    const fallbackImg = 'https://placehold.co/300x300?text=Product+Image';

    return (
        <div className="card shadow-sm h-100 border-0 hover-shadow transition-all">
            <Link to={`/products/${product.id}`} className="text-decoration-none text-dark">
                <img
                    src={product.img || fallbackImg}
                    alt={product.name}
                    className="card-img-top rounded-top"
                    style={{ height: '220px', objectFit: 'cover' }}
                />
            </Link>
            <div className="card-body text-center">
                <Link to={`/products/${product.id}`} className="text-decoration-none text-dark">
                    <h6 className="card-title fw-semibold mb-1">{product.name}</h6>
                    <p className="card-text fw-bold text-primary">
                        ₹{product.price?.toLocaleString('en-IN') || 'N/A'}
                    </p>
                </Link>
                <button
                    className="btn btn-sm btn-outline-danger mt-2"
                    onClick={() => {
                        removeItemFromFavoriteList(product.id, listName);
                        toast.info(`${product.name} removed from ${listName}`, { autoClose: 1500 });
                    }}
                >
                    <i className="bi bi-trash me-1"></i> Remove
                </button>
            </div>
        </div>
    );
};

const FavoritesPage = () => {
    const { favoritesLists, getListNames, addFavoriteList, removeItemFromFavoriteList } = useFavorites();
    const [newListName, setNewListName] = useState('');
    const [sortOptions, setSortOptions] = useState({});
    const listNames = getListNames();
    const totalFavoritesCount = listNames.reduce((acc, name) => acc + favoritesLists[name].length, 0);

    const handleCreateList = (e) => {
        e.preventDefault();
        const trimmedName = newListName.trim();
        if (trimmedName && !listNames.includes(trimmedName)) {
            addFavoriteList(trimmedName);
            toast.success(`List "${trimmedName}" created!`);
            setNewListName('');
        }
    };

    const handleDeleteList = (listName) => {
        if (window.confirm(`Are you sure you want to delete "${listName}" list?`)) {
            removeItemFromFavoriteList(null, listName); // Assuming this removes the whole list
            toast.error(`List "${listName}" deleted!`);
        }
    };

    const handleSortChange = (listName, sortType) => {
        setSortOptions({ ...sortOptions, [listName]: sortType });
    };

    const sortFavorites = (items, sortType) => {
        if (sortType === 'price') {
            return [...items].sort((a, b) => (a.price || 0) - (b.price || 0));
        } else if (sortType === 'name') {
            return [...items].sort((a, b) => a.name.localeCompare(b.name));
        }
        return items;
    };

    if (totalFavoritesCount === 0) {
        return (
            <div className="container py-5 text-center" style={{ minHeight: '60vh' }}>
                <h2 className="fw-bold mb-3">No Favorites Yet ❤️</h2>
                <p className="lead text-muted">Start exploring and add items to your favorite lists.</p>
                <Link to="/products" className="btn btn-primary btn-lg mt-3">
                    Browse Products →
                </Link>
            </div>
        );
    }

    return (
        <div className="container py-5">
            <h1
                className="fw-bold mb-4 text-center text-gradient"
                style={{
                    background: 'linear-gradient(to right, #007bff, #28a745)',
                    WebkitBackgroundClip: 'text',
                    color: 'transparent',
                }}
            >
                My Favorites ({totalFavoritesCount} Items)
            </h1>

            {/* Create New List */}
            <div className="mb-5 p-4 border rounded bg-light shadow-sm">
                <h4 className="fw-bold mb-3">Create a New List</h4>
                <form onSubmit={handleCreateList} className="d-flex gap-3">
                    <input
                        type="text"
                        className="form-control"
                        placeholder="e.g., Travel Gear, Gift Ideas..."
                        value={newListName}
                        onChange={(e) => setNewListName(e.target.value)}
                        required
                    />
                    <button type="submit" className="btn btn-success" disabled={!newListName.trim()}>
                        Create
                    </button>
                </form>
            </div>

            {/* Favorite Lists */}
            {listNames.map((listName) => {
                const sortedItems = sortFavorites(favoritesLists[listName], sortOptions[listName]);

                return (
                    <div key={listName} className="mb-5 pb-3 border-bottom">
                        <div className="d-flex justify-content-between align-items-center mb-3">
                            <h3 className="fw-bold m-0">
                                {listName}
                                <span className="badge bg-secondary ms-2">
                                    {favoritesLists[listName].length}
                                </span>
                            </h3>

                            <div className="d-flex gap-2 align-items-center">
                                <select
                                    className="form-select form-select-sm w-auto"
                                    value={sortOptions[listName] || ''}
                                    onChange={(e) => handleSortChange(listName, e.target.value)}
                                >
                                    <option value="">Sort By</option>
                                    <option value="price">Price</option>
                                    <option value="name">Name</option>
                                </select>
                                <button
                                    className="btn btn-sm btn-outline-danger"
                                    onClick={() => handleDeleteList(listName)}
                                >
                                    <i className="bi bi-trash me-1"></i> Delete List
                                </button>
                            </div>
                        </div>

                        {favoritesLists[listName].length > 0 ? (
                            <div className="row g-4">
                                {sortedItems.map((product) => (
                                    <div className="col-sm-6 col-md-4 col-lg-3" key={product.id}>
                                        <FavoriteItemCard product={product} listName={listName} />
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <p className="text-muted fst-italic">
                                This list is empty. Add items from product pages!
                            </p>
                        )}
                    </div>
                );
            })}
        </div>
    );
};

export default FavoritesPage;
