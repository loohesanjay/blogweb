import React from 'react';
import { Link } from 'react-router-dom';
import { posts } from '../posts/posts';

export default function Home() {
  return (
    <div className="page-container">
      <h1>Blog Posts</h1>
      <ul>
        {posts.map(post => (
          <li key={post.slug}>
            <Link to={`/post/${post.slug}`}>{post.title}</Link> — {post.date}
          </li>
        ))}
      </ul>
    </div>
  );
}
