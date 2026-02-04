import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { posts } from '../posts/posts';

export default function Category() {
  const { category } = useParams();

  // This filters the posts imported from your posts.js file
  const filteredPosts = posts.filter(post => post.category === category);

  return (
    <div style={{ 
      padding: '20px', 
      backgroundColor: '#CCF2B2', // Light Pastel Green Background
      minHeight: '100vh' 
    }}>
      <h1 style={{ color: '#18A13A' }}>Category: {category}</h1>
      
      {filteredPosts.length > 0 ? (
        <ul style={{ listStyleType: 'none', padding: 0 }}>
          {filteredPosts.map(post => (
            <li key={post.slug} style={{ marginBottom: '10px' }}>
              <Link 
                to={`/post/${post.slug}`} 
                style={{ 
                  color: '#18A13A', // Forest Green Links
                  fontWeight: 'bold', 
                  textDecoration: 'none',
                  fontSize: '1.2rem'
                }}
              >
                → {post.title}
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p style={{ 
          color: '#18A13A', 
          backgroundColor: '#F6E63B', // Bright Sunshine Yellow Alert
          padding: '10px',
          display: 'inline-block' 
        }}>
          No posts found in this category.
        </p>
      )}
      
      <div style={{ marginTop: '20px' }}>
        <Link to="/" style={{ color: '#18A13A' }}>Back to Home</Link>
      </div>
    </div>
  );
}