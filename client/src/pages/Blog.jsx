import React, { useState, useEffect } from 'react';
import axios from 'axios';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

export default function Blog() {
  const [posts, setPosts] = useState([]);
  const [selectedPost, setSelectedPost] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBlogPosts();
  }, []);

  const fetchBlogPosts = async () => {
    try {
      const response = await axios.get('/api/blog');
      setPosts(response.data);
    } catch (error) {
      console.error('Error fetching blog posts:', error);
      setPosts(defaultPosts);
    } finally {
      setLoading(false);
    }
  };

  const defaultPosts = [
    {
      id: 1,
      title: 'Getting Started with React',
      excerpt: 'Learn the fundamentals of React and build your first component.',
      content: '# Getting Started with React\n\nReact is a JavaScript library for building user interfaces with reusable components...',
      date: '2025-07-01',
      category: 'Development'
    },
    {
      id: 2,
      title: 'Machine Learning Basics',
      excerpt: 'Introduction to machine learning concepts and practical applications.',
      content: '# Machine Learning Basics\n\nMachine learning enables computers to learn from data and make predictions...',
      date: '2025-06-15',
      category: 'AI/ML'
    },
    {
      id: 3,
      title: 'Data Analytics Best Practices',
      excerpt: 'Tips and tricks for effective data analysis and visualization.',
      content: '# Data Analytics Best Practices\n\nEffective data analysis requires a systematic approach...',
      date: '2025-06-01',
      category: 'Data Science'
    }
  ];

  if (loading) {
    return <div className="text-center py-16">Loading blog posts...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50 py-16">
      <div className="max-w-6xl mx-auto px-4">
        {!selectedPost ? (
          <>
            <h1 className="text-5xl font-bold text-center mb-4">Blog</h1>
            <p className="text-center text-gray-600 mb-12">Articles about development, data science, and technology</p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {posts.map(post => (
                <div key={post.id} className="bg-white rounded-lg shadow-md hover:shadow-xl transition p-6 cursor-pointer" onClick={() => setSelectedPost(post)}>
                  <span className="text-blue-600 text-sm font-semibold">{post.category}</span>
                  <h2 className="text-2xl font-bold text-gray-900 mt-2 mb-3">{post.title}</h2>
                  <p className="text-gray-600 mb-4">{post.excerpt}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-500 text-sm">{new Date(post.date).toLocaleDateString()}</span>
                    <button className="text-blue-600 hover:text-blue-800 font-semibold">Read More →</button>
                  </div>
                </div>
              ))}
            </div>
          </>
        ) : (
          <div className="max-w-4xl mx-auto">
            <button onClick={() => setSelectedPost(null)} className="mb-6 text-blue-600 hover:text-blue-800">
              ← Back to Blog
            </button>
            <article className="bg-white rounded-lg shadow-md p-8">
              <span className="text-blue-600 text-sm font-semibold">{selectedPost.category}</span>
              <h1 className="text-4xl font-bold text-gray-900 mt-2 mb-2">{selectedPost.title}</h1>
              <p className="text-gray-500 mb-6">{new Date(selectedPost.date).toLocaleDateString()}</p>
              <div className="prose max-w-none">
                <ReactMarkdown remarkPlugins={[remarkGfm]}>
                  {selectedPost.content}
                </ReactMarkdown>
              </div>
            </article>
          </div>
        )}
      </div>
    </div>
  );
}
