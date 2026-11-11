import axios from 'axios';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './viewPosts.css';

function getPostList(data) {
  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.posts)) return data.posts;
  if (Array.isArray(data?.data)) return data.data;
  return [];
}

function ViewPosts() {
  const [posts, setPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');
  const email = localStorage.getItem('email');
  const navigate = useNavigate();

  useEffect(() => {
    async function loadPosts() {
      try {
        const response = await axios.get('/v1/posts', {
          params: { email },
        });
        setPosts(getPostList(response.data));
      } catch (error) {
        console.error('Unable to load posts:', error);
        setErrorMessage(error.response?.data?.message || 'We could not load the posts right now.');
      } finally {
        setIsLoading(false);
      }
    }

    loadPosts();
  }, [email]);

  return (
    <main className="view-posts-page">
      <header className="posts-feed-header">
        <div>
          <p className="posts-eyebrow">Community feed</p>
          <h1>All posts</h1>
          <p className="posts-feed-intro">See what your tribe is talking about.</p>
        </div>
        <div className="feed-actions">
          <button className="feed-secondary-button" type="button" onClick={() => navigate('/home')}>
            Home
          </button>
          <button className="feed-primary-button" type="button" onClick={() => navigate('/post')}>
            Create a post
          </button>
        </div>
      </header>

      <section className="posts-feed" aria-labelledby="all-posts-heading">
        <div className="feed-section-heading">
          <h2 id="all-posts-heading">Latest conversations</h2>
          {!isLoading && !errorMessage && <span>{posts.length} {posts.length === 1 ? 'post' : 'posts'}</span>}
        </div>

        {isLoading && <p className="feed-status">Loading posts...</p>}
        {!isLoading && errorMessage && <p className="feed-status feed-error">{errorMessage}</p>}
        {!isLoading && !errorMessage && posts.length === 0 && (
          <div className="empty-posts">
            <span className="empty-posts-icon" aria-hidden="true">✦</span>
            <h2>No posts yet</h2>
            <p>Be the first person to start a conversation.</p>
            <button className="feed-primary-button" type="button" onClick={() => navigate('/post')}>
              Share something
            </button>
          </div>
        )}

        {!isLoading && !errorMessage && posts.length > 0 && (
          <div className="post-list">
            {posts.map((post, index) => {
              const postId = post.id ?? post._id ?? index;
              const author = 'You';

              return (
                <article className="post-item" key={postId}>
                  <div className="post-avatar" aria-hidden="true">{author.charAt(0).toUpperCase()}</div>
                  <div className="post-content">
                    <div className="post-meta">
                      <strong>{author}</strong>
                      {post.created_at && (
                        <time dateTime={post.created_at}>
                          {new Date(post.created_at).toLocaleString([], {
                            dateStyle: 'medium',
                            timeStyle: 'short',
                          })}
                        </time>
                      )}
                    </div>
                    <h3>{post.title || 'Untitled post'}</h3>
                    <p>{post.content}</p>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </main>
  );
}

export default ViewPosts;
