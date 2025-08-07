// src/components/PostForm.js
import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function PostForm() {
  const [formData, setFormData] = useState({ title: '', content: '', author: '' });
  const navigate = useNavigate();

  const handleChange = e => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    await axios.post('http://localhost:5000/api/posts', formData);
    navigate('/');
  };

  return (
    <div className="card p-4">
      <h3>Create a New Post</h3>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label>Title</label>
          <input className="form-control" name="title" required onChange={handleChange} />
        </div>
        <div className="mb-3">
          <label>Author</label>
          <input className="form-control" name="author" required onChange={handleChange} />
        </div>
        <div className="mb-3">
          <label>Content</label>
          <textarea className="form-control" name="content" rows="5" required onChange={handleChange} />
        </div>
        <button className="btn btn-primary">Submit</button>
      </form>
    </div>
  );
}

export default PostForm;
