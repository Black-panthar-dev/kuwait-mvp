import { useState } from 'react';
import { createListing } from '../api';

export default function CreateListing() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [pricePerDay, setPricePerDay] = useState('');
  const [pricePerHour, setPricePerHour] = useState('');
  const [availability, setAvailability] = useState(true);
  const [message, setMessage] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage('');
    try {
      await createListing({
        title,
        description,
        price_per_day: parseFloat(pricePerDay),
        price_per_hour: pricePerHour ? parseFloat(pricePerHour) : null,
        availability,
      });
      setMessage('Listing created successfully.');
      setTitle('');
      setDescription('');
      setPricePerDay('');
      setPricePerHour('');
      setAvailability(true);
    } catch (err) {
      setMessage(err.response?.data?.detail || 'Failed to create listing');
    }
  }

  return (
    <div className="page-card">
      <h2>Create Listing</h2>
      <form onSubmit={handleSubmit} className="form-grid">
        <label>
          Title
          <input value={title} onChange={(e) => setTitle(e.target.value)} required />
        </label>
        <label>
          Description
          <textarea value={description} onChange={(e) => setDescription(e.target.value)} required />
        </label>
        <label>
          Price per day (KD)
          <input value={pricePerDay} onChange={(e) => setPricePerDay(e.target.value)} type="number" step="0.001" required />
        </label>
        <label>
          Price per hour (KD)
          <input value={pricePerHour} onChange={(e) => setPricePerHour(e.target.value)} type="number" step="0.001" />
        </label>
        <label className="checkbox-label">
          <input checked={availability} onChange={(e) => setAvailability(e.target.checked)} type="checkbox" /> Available now
        </label>
        <button type="submit">Create Listing</button>
        {message && <div className="form-success">{message}</div>}
      </form>
    </div>
  );
}
