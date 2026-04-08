import { useState, useEffect } from 'react';

const API = 'http://localhost:5000/api/posts';

function App() {
  const [posts, setPosts] = useState([]);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  // Load posts from MongoDB when page loads
  useEffect(() => {
    fetch(API)
      .then(res => res.json())
      .then(data => setPosts(data));
  }, []);

  // Add new post to MongoDB
  const addPost = async () => {
    if (!title || !content) return alert('Please fill in all fields!');
    const res = await fetch(API, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, content })
    });
    const newPost = await res.json();
    setPosts([newPost, ...posts]);
    setTitle('');
    setContent('');
  };

  // Delete post from MongoDB
  const deletePost = async (id) => {
    await fetch(`${API}/${id}`, { method: 'DELETE' });
    setPosts(posts.filter(post => post._id !== id));
  };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px' }}>
      <h1>📝 My Blog App</h1>

      {/* Add Post Form */}
      <div style={{ background: '#f5f5f5', padding: '20px', borderRadius: '8px', marginBottom: '30px' }}>
        <h2>Add New Post</h2>
        <input
          type="text"
          placeholder="Post title..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={{ width: '100%', padding: '10px', marginBottom: '10px', borderRadius: '6px', border: '1px solid #ccc' }}
        />
        <textarea
          placeholder="Post content..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          rows={4}
          style={{ width: '100%', padding: '10px', marginBottom: '10px', borderRadius: '6px', border: '1px solid #ccc' }}
        />
        <button
          onClick={addPost}
          style={{ background: '#6c63ff', color: '#fff', padding: '10px 24px', border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: '16px' }}
        >
          Publish Post
        </button>
      </div>

      {/* Blog Posts List */}
      <p>Total Posts: {posts.length}</p>
      {posts.map(post => (
        <div key={post._id} style={{ border: '1px solid #ccc', borderRadius: '8px', padding: '16px', marginBottom: '16px' }}>
          <h2>{post.title}</h2>
          <p>{post.content}</p>
          <small style={{ color: '#999' }}>{new Date(post.createdAt).toLocaleDateString()}</small>
          <br/>
          <button
            onClick={() => deletePost(post._id)}
            style={{ background: '#ff6584', color: '#fff', padding: '8px 16px', border: 'none', borderRadius: '6px', cursor: 'pointer', marginTop: '10px' }}
          >
            🗑️ Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default App;