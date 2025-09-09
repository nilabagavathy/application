// src/App.js
import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL = 'https://jsonplaceholder.typicode.com/posts';

function App() {
  const [items, setItems] = useState([]);
  const [newItem, setNewItem] = useState({ title: '', body: '' });
  const [editItem, setEditItem] = useState(null);

  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    const response = await axios.get(API_URL);
    setItems(response.data);
  };

  const addItem = async () => {
    const response = await axios.post(API_URL, newItem);
    setItems([...items, response.data]);
    setNewItem({ title: '', body: '' });
  };

  const updateItem = async (id) => {
    const response = await axios.put(`${API_URL}/${id}`, editItem);
    setItems(items.map(item => (item.id === id ? response.data : item)));
    setEditItem(null);
  };

  const deleteItem = async (id) => {
    await axios.delete(`${API_URL}/${id}`);
    setItems(items.filter(item => item.id !== id));
  };

  return (
    <div>
      <h1>Item List</h1>
      <ul>
        {items.map(item => (
          <li key={item.id}>
            {editItem && editItem.id === item.id ? (
              <div>
                <input
                  type="text"
                  value={editItem.title}
                  onChange={e => setEditItem({ ...editItem, title: e.target.value })}
                />
                <input
                  type="text"
                  value={editItem.body}
                  onChange={e => setEditItem({ ...editItem, body: e.target.value })}
                />
                <button onClick={() => updateItem(item.id)}>Update</button>
              </div>
            ) : (
              <div>
                <strong>{item.title}</strong>: {item.body}
                <button onClick={() => setEditItem(item)}>Edit</button>
                <button onClick={() => deleteItem(item.id)}>Delete</button>
              </div>
            )}
          </li>
        ))}
      </ul>

      <h2>Add New Item</h2>
      <input
        type="text"
        placeholder="Title"
        value={newItem.title}
        onChange={e => setNewItem({ ...newItem, title: e.target.value })}
      />
      <input
        type="text"
        placeholder="Body"
        value={newItem.body}
        onChange={e => setNewItem({ ...newItem, body: e.target.value })}
      />
      <button onClick={addItem}>Add</button>
    </div>
  );
}

export default App;
