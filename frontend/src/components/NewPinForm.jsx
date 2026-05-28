import { useState } from 'react';
import axios from 'axios';

function NewPinForm({ currentUser, newPlace, onCreated }) {
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const [rating, setRating] = useState(1);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      username: currentUser,
      title,
      desc,
      rating,
      lat: newPlace.lat,
      long: newPlace.lng
    };

    try {
      const response = await axios.post('/api/pins', payload);
      onCreated(response.data);
    } catch (error) {
      console.error('Error creating pin:', error);
    }
  };

  if (!currentUser) {
    return (
      <div className="card">
        <p>Please login to add a pin.</p>
      </div>
    );
  }

  return (
    <div className="card">
      <label>Title</label>
      <input
        placeholder="Enter a title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <label>Description</label>
      <textarea
        placeholder="Say something about this place..."
        value={desc}
        onChange={(e) => setDesc(e.target.value)}
      />
      <label>Rating</label>
      <select value={rating} onChange={(e) => setRating(Number(e.target.value))}>
        {[1, 2, 3, 4, 5].map((v) => (
          <option key={v} value={v}>{v}</option>
        ))}
      </select>
      <button className="submitButton" onClick={handleSubmit}>Add Pin</button>
    </div>
  );
}

export default NewPinForm;