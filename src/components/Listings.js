import { useEffect, useState } from 'react';
import { fetchListings, fetchMyListings } from '../api';

export default function Listings({ showMine = false }) {
  const [listings, setListings] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    async function load() {
      try {
        const data = showMine ? await fetchMyListings() : await fetchListings();
        setListings(data);
      } catch (err) {
        setError(err.response?.data?.detail || 'Failed to load listings');
      }
    }
    load();
  }, [showMine]);

  return (
    <div className="page-card">
      <h2>{showMine ? 'My Listings' : 'All Listings'}</h2>
      {error && <div className="form-error">{error}</div>}
      {listings.length === 0 ? (
        <p>No listings available yet.</p>
      ) : (
        <div className="listings-grid">
          {listings.map((listing) => (
            <div key={listing.id} className="listing-card">
              <h3>{listing.title}</h3>
              <p>{listing.description}</p>
              <p><strong>Daily price:</strong> KD {listing.price_per_day?.toFixed(3)}</p>
              {listing.price_per_hour != null && (
                <p><strong>Hourly price:</strong> KD {listing.price_per_hour.toFixed(3)}</p>
              )}
              <p><strong>Available:</strong> {listing.availability ? 'Yes' : 'No'}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
