// src/components/PostList.js
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

function PostList() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:5000/api/posts')
      .then(res => setPosts(res.data));
  }, []);

  return (
    <div>
      <h2 className="mb-4">All Blog Posts</h2>
      {posts.length === 0 ? (
        <div className="alert alert-info">No posts available.</div>
      ) : (
        <div className="list-group">
          {posts.map(post => (
            <Link
              key={post._id}
              to={`/post/${post._id}`}
              className="list-group-item list-group-item-action"
            >
              <h5 className="mb-1">{post.title}</h5>
              <small className="text-muted">By {post.author}</small>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export default PostList;
