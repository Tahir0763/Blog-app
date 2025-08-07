// src/components/PostDetails.js
import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Link } from 'react-router-dom'; 
function PostDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);

  useEffect(() => {
    axios.get(`http://localhost:5000/api/posts/${id}`)
      .then(res => setPost(res.data));
  }, [id]);

  const handleDelete = async () => {
    await axios.delete(`http://localhost:5000/api/posts/${id}`);
    navigate('/');
  };

  if (!post) return <div className="alert alert-secondary">Loading...</div>;

  return (
    <div className="card p-4">
      <h2>{post.title}</h2>
      <p className="text-muted">By {post.author}</p>
      <hr />
      <p>{post.content}</p>
      <button className="btn btn-danger mt-3" onClick={handleDelete}>Delete</button>
      <Link to={`/edit/${id}`} className="btn btn-secondary mt-2 ms-2">Edit</Link>
    </div>
  );
}

export default PostDetails;
