// src/components/EditPost.js
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';

function EditPost() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    content: ''
  });

  useEffect(() => {
    axios.get(`http://localhost:5000/api/posts/${id}`)
      .then(res => setFormData(res.data))
      .catch(err => console.error(err));
  }, [id]);

  const handleChange = e => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      await axios.put(`http://localhost:5000/api/posts/${id}`, formData);
      navigate(`/post/${id}`);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="card p-4">
      <h3>Edit Post</h3>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label>Title</label>
          <input className="form-control" name="title" value={formData.title} onChange={handleChange} />
        </div>
        <div className="mb-3">
          <label>Author</label>
          <input className="form-control" name="author" value={formData.author} onChange={handleChange} />
        </div>
        <div className="mb-3">
          <label>Content</label>
          <textarea className="form-control" name="content" value={formData.content} rows="5" onChange={handleChange} />
        </div>
        <button className="btn btn-primary">Update</button>
      </form>
    </div>
  );
}

export default EditPost;
