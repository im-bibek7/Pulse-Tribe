import axios from 'axios';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../css/viewPosts.css';
import commentIcon from '../assets/comment-icon.png';

function getPostList(data) {
  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.posts)) return data.posts;
  if (Array.isArray(data?.data)) return data.data;
  return [];
}

function getCommentList(data) {
  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.comments)) return data.comments;
  if (Array.isArray(data?.data)) return data.data;
  return [];
}

function ViewPosts({ user, onUnauthenticated }) {
  const [state, setState] = useState({
    posts: [],
    commentsByPost: {},
    commentDrafts: {},
    commentErrors: {},
    submittingPostId: null,
    deletingCommentId: null,
    likedPosts: {},
    likeCounts: {},
    commentLikeCounts: {},
    likeErrors: {},
    likingPostId: null,
    isLoading: true,
    errorMessage: '',
  });

  const updateState = (key, value) => {
    setState((current) => ({
      ...current,
      [key]: typeof value === 'function' ? value(current[key]) : value,
    }));
  };

  const {
    posts,
    commentsByPost,
    commentDrafts,
    commentErrors,
    submittingPostId,
    deletingCommentId,
    likedPosts,
    likeCounts,
    commentLikeCounts,
    likeErrors,
    likingPostId,
    isLoading,
    errorMessage,
  } = state;
  const navigate = useNavigate();

  useEffect(() => {
    async function loadPosts() {
      try {
        const [response, postLikesResponse, commentLikesResponse] = await Promise.all([
          axios.get('/v1/posts'),
          axios.get('/v1/likes/posts'),
          axios.get('/v1/likes/comments'),
        ]);
        const loadedPosts = getPostList(response.data);
        updateState('posts', loadedPosts);
        updateState('likeCounts', postLikesResponse.data.likes_count || {});
        updateState('likedPosts',
          Object.fromEntries(
            (postLikesResponse.data.liked_post_ids || []).map((postId) => [postId, true])
          )
        );
        updateState('commentLikeCounts', commentLikesResponse.data);
      } catch (error) {
        if (error.response?.status === 401) {
          onUnauthenticated();
          return;
        }
        console.error('Unable to load posts:', error);
        updateState('errorMessage', error.response?.data?.message || 'We could not load the posts right now.');
      } finally {
        updateState('isLoading', false);
      }
    }

    loadPosts();
  }, [onUnauthenticated]);

  async function Comments(postId,show=false) {
    updateState('commentsByPost', (current) => ({ ...current, [postId]: { loading: true, comments: [] } }))
    if (show) {      
      try {
      const response = await axios.get(`/v1/posts/${postId}/comments`);
      updateState('commentsByPost', (current) => ({
        ...current,
        [postId]: { loading: false, comments: getCommentList(response.data) },
      }));
    } catch (error) {
      if (error.response?.status === 401) {
        onUnauthenticated();
        return;
      }
      updateState('commentErrors', (current) => ({ ...current, [postId]: 'Unable to load comments.' }));
    }
    }
    else updateState('commentsByPost', (current) => ({ ...current, [postId]: undefined }));

  }

  async function submitComment(event, postId) {
    event.preventDefault();
    const content = commentDrafts[postId]?.trim();
    if (!content) return;

    updateState('submittingPostId', postId);
    updateState('commentErrors', (current) => ({ ...current, [postId]: '' }));
    try {
      const response = await axios.post('/v1/comments', {
        comment: { content, user_id: user.id, post_id: postId },
      });
      updateState('commentsByPost', (current) => ({
        ...current,
        [postId]: {
          loading: false,
          comments: [...(current[postId]?.comments || []), response.data],
        },
      }));
      updateState('commentDrafts', (current) => ({ ...current, [postId]: '' }));
    } catch (error) {
      if (error.response?.status === 401) {
        onUnauthenticated();
        return;
      }
      updateState('commentErrors', (current) => ({
        ...current,
        [postId]: error.response?.data?.errors?.join(', ') || 'Unable to save comment.',
      }));
    } finally {
      updateState('submittingPostId', null);
    }
  }

  async function deleteComment(postId, commentId) {
    updateState('deletingCommentId', commentId);
    updateState('commentErrors', (current) => ({ ...current, [postId]: '' }));
    try {
      await axios.delete(`/v1/comments/${commentId}`);
      updateState('commentsByPost', (current) => ({
        ...current,
        [postId]: {
          ...current[postId],
          comments: current[postId].comments.filter((comment) => comment.id !== commentId),
        },
      }));
    } catch (error) {
      if (error.response?.status === 401) {
        onUnauthenticated();
        return;
      }
      updateState('commentErrors', (current) => ({
        ...current,
        [postId]: error.response?.data?.error || 'Unable to delete comment.',
      }));
    } finally {
      updateState('deletingCommentId', null);
    }
  }

  async function toggleLike(postId) {
    if (likedPosts[postId] || likingPostId === postId) return;

    updateState('likingPostId', postId);
    updateState('likeErrors', (current) => ({ ...current, [postId]: '' }));
    try {
      const response = await axios.post(`/v1/posts/${postId}/likes`);
      updateState('likedPosts', (current) => ({ ...current, [postId]: true }));
      if (response.status === 201) {
        updateState('likeCounts', (current) => ({
          ...current,
          [postId]: (current[postId] ?? 0) + 1,
        }));
      }
    } catch (error) {
      if (error.response?.status === 401) {
        onUnauthenticated();
        return;
      }
      updateState('likeErrors', (current) => ({
        ...current,
        [postId]: error.response?.data?.errors?.join(', ') || 'Unable to like this post.',
      }));
    } finally {
      updateState('likingPostId', null);
    }
  }

  return (
    <main className="view-posts-page">
      <header className="posts-feed-header">
        <div>
          <p className="posts-eyebrow">Community feed</p>
          <h1>All posts</h1>
          <p className="posts-feed-intro">See what your tribe is talking about.</p>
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
              const author = post.user?.name || 'Community member';
              const isLiked = likedPosts[postId];
              const likeCount = likeCounts[postId] ?? post.likes_count ?? 0;

              return (
                <article className="post-item" key={postId}>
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
                      <button className="post-more-button" type="button" aria-label="More post options">•••</button>
                    </header>
                    <h3>{post.title || 'Untitled post'}</h3>
                    {post.image_url && (
                      <img className="post-image" src={post.image_url} alt={post.title || 'Post attachment'} />
                    )}
                    <p>{post.content}</p>
                    <div className="post-actions" aria-label="Post actions">
                      <button
                        className={isLiked ? 'post-action liked' : 'post-action'}
                        type="button"
                        aria-label={isLiked ? 'Unlike post' : 'Like post'}
                        aria-pressed={Boolean(isLiked)}
                        disabled={likingPostId === postId}
                        onClick={() => toggleLike(postId)}
                      >
                        <span aria-hidden="true">{isLiked ? '♥' : '♡'}</span>
                      </button>
                      <button
                        className="post-action"
                        type="button"
                        aria-label="Show comments"
                        onClick={() => Comments(postId, !commentsByPost[postId])}
                      >
                        <img src={commentIcon} alt="" aria-hidden="true" className="post-action-icon" />
                      </button>
                      <span className="post-like-count">{likeCount} {likeCount === 1 ? 'like' : 'likes'}</span>
                      {likeErrors[postId] && <span className="comments-error">{likeErrors[postId]}</span>}
                    </div>
                    <section className="comments-section" aria-labelledby={`comments-${postId}`}>
                      <div className="comments-heading">
                        <h4 id={`comments-${postId}`}>Comments</h4>
                        {commentsByPost[postId]?.comments && <span>{commentsByPost[postId].comments.length}</span>}
                      </div>
                      {!commentsByPost[postId] && (
                        <button className="comments-load-button" type="button" onClick={() => Comments(postId,true)}>
                          Show comments
                        </button>
                      )}
                       {commentsByPost[postId] && (
                        <button className="comments-load-button" type="button" onClick={() => Comments(postId,false)}>
                          Hide comments
                        </button>
                      )}
                      {commentsByPost[postId]?.loading && <p className="comments-status">Loading comments...</p>}
                      {commentsByPost[postId]?.comments.map((comment, index) => (
                        <div className="comment-item" key={comment.id ?? `${postId}-comment-${index}`}>
                          <strong>{comment.user?.name || 'You'}</strong>
                          <p>{comment.content}</p>
                          <span className="post-like-count">
                            {commentLikeCounts[comment.id] ?? 0} likes
                          </span>
                          {String(comment.user?.id) === String(user.id) && (
                            <button
                              className="comment-delete-button"
                              type="button"
                              onClick={() => deleteComment(postId, comment.id)}
                              disabled={deletingCommentId === comment.id}
                            >
                              {deletingCommentId === comment.id ? 'Deleting...' : 'Delete'}
                            </button>
                          )}
                        </div>
                      ))}
                      {commentErrors[postId] && <p className="comments-error">{commentErrors[postId]}</p>}                    
                      <form className="comment-form" onSubmit={(event) => submitComment(event, postId)}>
                        <input
                          aria-label={`Comment on ${post.title || 'post'}`}
                          value={commentDrafts[postId] || ''}
                          onChange={(event) => updateState('commentDrafts', (current) => ({ ...current, [postId]: event.target.value }))}
                          placeholder="Add a comment..."
                        />
                        <button type="submit" disabled={submittingPostId === postId || !commentDrafts[postId]?.trim()}>
                          {submittingPostId === postId ? 'Posting...' : 'Post'}
                        </button>
                      </form>
                    </section>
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
