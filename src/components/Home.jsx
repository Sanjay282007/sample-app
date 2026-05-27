import React, { useState, useEffect } from 'react';
import './Home.css';

function Home() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/posts?_limit=5')
      .then((response) => response.json())
      .then((data) => {
        setPosts(data);
        setLoading(false);
      })
      .catch((error) => console.error('Error fetching data:', error));
  }, []);

  if (loading) return <p>Loading posts...</p>;

  return (
    <div className="page-container">
      <h1 className="page-title">Latest Posts</h1>
      <div className="posts-container">
        {posts.map((post) => (
          <div key={post.id} className="content-block">
            <h3>{post.title}</h3>
            <p>{post.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;