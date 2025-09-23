import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

function App() {
  const [items, setItems] = useState([]);
  const [newItem, setNewItem] = useState('');
  const [health, setHealth] = useState('checking...');

  useEffect(() => {
    fetchItems();
    checkHealth();
  }, []);

  const checkHealth = async () => {
    try {
      const response = await axios.get(`${API_URL}/health`);
      setHealth(response.data.status);
    } catch (error) {
      setHealth('unhealthy');
    }
  };

  const fetchItems = async () => {
    try {
      const response = await axios.get(`${API_URL}/api/items`);
      setItems(response.data);
    } catch (error) {
      console.error('Error fetching items:', error);
    }
  };

  const addItem = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API_URL}/api/items`, { name: newItem });
      setNewItem('');
      fetchItems();
    } catch (error) {
      console.error('Error adding item:', error);
    }
  };

  const deleteItem = async (id) => {
    try {
      await axios.delete(`${API_URL}/api/items/${id}`);
      fetchItems();
    } catch (error) {
      console.error('Error deleting item:', error);
    }
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Test Full Stack App</h1>
        <p>Backend Status: <span className={`status-${health}`}>{health}</span></p>
      </header>

      <main>
        <form onSubmit={addItem} className="item-form">
          <input
            type="text"
            value={newItem}
            onChange={(e) => setNewItem(e.target.value)}
            placeholder="Enter new item"
            required
          />
          <button type="submit">Add Item</button>
        </form>

        <div className="items-list">
          {items.map(item => (
            <div key={item.id} className="item">
              <span>{item.name}</span>
              <button onClick={() => deleteItem(item.id)}>Delete</button>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

export default App;