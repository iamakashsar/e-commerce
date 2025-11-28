// FavoritesNotification.jsx
import { useEffect, useState } from 'react';
import { useFavorites } from '../contexts/FavoritesContext.jsx';
import { useNavigate } from 'react-router-dom';
import './FavoritesNotification.css';

const FavoritesNotification = () => {
  const { favoriteItems } = useFavorites();
  const navigate = useNavigate();
  const [show, setShow] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (!favoriteItems || favoriteItems.length === 0) return;

    const checkAndNotify = () => {
      const lastNotify = localStorage.getItem('lastFavNotify');
      const now = new Date().getTime();
      const threeDays = 3 * 24 * 60 * 60 * 1000;

      if (!lastNotify || now - lastNotify >= threeDays) {
        // Create personalized message
        const names = favoriteItems.slice(0, 3).map(item => item.name).join(', ');
        const extra = favoriteItems.length > 3 ? ` and ${favoriteItems.length - 3} more` : '';
        setMessage(`💖 Hey! Your favorite products (${names}${extra}) are waiting for you. Click to view!`);

        setShow(true);
        localStorage.setItem('lastFavNotify', now);

        // Hide after 5 seconds
        setTimeout(() => setShow(false), 5000);
      }
    };

    checkAndNotify();
    const interval = setInterval(checkAndNotify, 24 * 60 * 60 * 1000);

    return () => clearInterval(interval);
  }, [favoriteItems]);

  if (!show) return null;

  return (
    <div 
      className="fav-notification" 
      onClick={() => navigate('/favorites')} 
      style={{ cursor: 'pointer' }}
    >
      <p>{message}</p>
    </div>
  );
};

export default FavoritesNotification;
