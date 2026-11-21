import 'bootstrap/dist/css/bootstrap.min.css';
import { useState } from 'react';
import '../css/postsPage.css';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function PostsPage({ onUnauthenticated })
{
      const [showToast, setShowToast] = useState(false);
      const [toastMessage, setToastMessage] = useState('');
      const navigate = useNavigate();
    
    function showpostsSuccess() {
        setToastMessage('Post Created successfully.');
        setShowToast(true);
        window.setTimeout(() => {
          navigate('/posts');
        }, 500);
      }
    
    function showpostsFail(error) {
        setToastMessage(error.response?.data?.message || 'Post Creation Failed');
        setShowToast(true);
        console.log(error);
    }  
    async function handlePostSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const title = form.elements.title.value;
    const content = form.elements.content.value;
    const image = form.elements.fileUpload.files[0];
    const formData = new FormData();
    formData.append('title', title);
    formData.append('content', content);
    formData.append('image', image);
    try {
      const response = await axios.post('/v1/posts', formData);

      if (response.status === 201) {
        // console.log('post success',response.data);
        showpostsSuccess();
      }
    } catch (error) {
      if (error.response?.status === 401) {
        onUnauthenticated();
        return;
      }
      console.error('posts failed:', error);
      showpostsFail(error);
    }
  }

return (
<main className="posts-page">
      <form className="posts-card" onSubmit={handlePostSubmit}>
        <div className="posts-heading">
          <p className="posts-eyebrow">Share with your tribe</p>
          <h1>Create Your Post</h1>
          <p className="posts-intro">Start a conversation by sharing what is on your mind.</p>
        </div>

        <div className="post-field">
          <label htmlFor="title">Title</label>
          <input
            type="text"
            id="title"
            name="title"
            placeholder="Give your post a title"
            autoComplete="off"
            required
          />
        </div>

        <div className="post-field">
          <label htmlFor="content">Content</label>
          <textarea
            id="content"
            name="content"
            placeholder="Write something worth sharing..."
            rows="7"
          />
        </div>

          <div className="post-field">
          <label htmlFor="fileUpload">Upload File</label>
            <input
              type="file"
            id="fileUpload"
            name="fileUpload"
            required
          />
        </div>

        <div className="posts-actions">
          <button type="submit" className="create-post-button">Create a Post</button>
          <button
            type="button"
            className="back-button"
            onClick={() => navigate('/home')}
          >
            Home
          </button>
        </div>
      </form>
</main>
)
}


export default PostsPage;