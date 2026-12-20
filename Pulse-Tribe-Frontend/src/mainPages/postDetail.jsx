import axios from 'axios';
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import '../css/viewPosts.css';

function PostDetail({ onUnauthenticated }) {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [state, setState] = useState({ loading: true, error: '' });

  useEffect(() => {
    let active = true;

    async function loadPost() {
      try {
        const response = await axios.get(`/v1/posts/${id}`);
        if (!active) return;
        setPost(response.data);
      } catch (error) {
        if (!active) return;
        if (error.response?.status === 401) {
          onUnauthenticated();
          return;
        }
        setState({
          loading: false,
          error: error.response?.data?.error || 'We could not load this post.',
        });
        return;
      }

      setState({ loading: false, error: '' });
    }

    loadPost();
    return () => { active = false; };
  }, [id, onUnauthenticated]);

  if (state.loading) {
    return <main className="view-posts-page"><p className="feed-status">Loading post...</p></main>;
  }

  if (state.error || !post) {
    return (
      <main className="view-posts-page">
        <p className="feed-status feed-error">{state.error || 'Post not found.'}</p>
        <Link className="comments-load-button" to="/posts">Back to posts</Link>
      </main>
    );
  }

  const author = post.user?.name || 'Community member';

  return (
    <main className="view-posts-page">
      <header className="posts-feed-header">
        <div>
          <p className="posts-eyebrow">Community feed</p>
          <h1>Post</h1>
        </div>
        <Link className="comments-load-button" to="/posts">Back to posts</Link>
      </header>

      <article className="post-item">
        <div className="post-content">
          <header className="post-header">
            <div className="post-avatar" aria-hidden="true">{author.charAt(0).toUpperCase()}</div>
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
          </header>
          <h2>{post.title || 'Untitled post'}</h2>
          {post.image_url && <img className="post-image" src={post.image_url} alt={post.title || 'Post attachment'} />}
          <p>{post.content}</p>
        </div>
      </article>
    </main>
  );
}

export default PostDetail;

