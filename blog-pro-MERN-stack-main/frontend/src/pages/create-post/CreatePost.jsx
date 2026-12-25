import { useState } from "react";
import "./CreatePost.css";
import { useEffect } from "react";
const CreatePost = () => {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [content, setContent] = useState("");
  const [file, setFile] = useState(null);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const formHandler = (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("image", file);
    formData.append("title", title);
    formData.append("content", content);
    formData.append("category", category);
  };

  return (
    <div className="createPost">
      {/* Page Header */}
      <div className="creat-header">
        <div className="title">
          <h1>Create A New Article</h1>
          <img src="/images/shapes/yello.png" alt="" />
        </div>
        <p>Share your ideas and stories with the MARGINALIA community</p>
      </div>

      {/* Article Form */}
      <form className="create-post-form" onSubmit={formHandler}>
        {/* Left Column */}
        <div className="form-left">
          <div className="form-group">
            <label htmlFor="title">Title *</label>
            <input
              type="text"
              id="title"
              placeholder="Enter a compelling title..."
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="category">Category *</label>

            <select
              id="category"
              name="category"
              required
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="">Select a category</option>
              <option value="Technology">Technology</option>
              <option value="Lifestyle">Lifestyle</option>
              <option value="Travel">Travel</option>
              <option value="Health">Health</option>
              <option value="Culture">Culture</option>
              <option value="Design">Design</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="coverImage">Cover Image *</label>
            <label htmlFor="coverImage" className="upload-box">
              <i className="bi bi-image"></i>
              <strong>Upload a cover image</strong>
              <span>Drag & drop or click to browse</span>
              <small>JPG, PNG, up to 5MB</small>
              <input
                type="file"
                id="coverImage"
                accept="image/png, image/jpeg"
                required
                onChange={(e) => setFile(e.target.files[0])}
              />
            </label>
          </div>
        </div>

        {/* Right Column */}
        <div className="form-right">
          <div className="form-group">
            <label htmlFor="content">Content *</label>
            <textarea
              id="content"
              placeholder="Start writing your article..."
              rows="10"
              required
              value={content}
              onChange={(e) => setContent(e.target.value)}
            />
          </div>
        </div>

        {/* Form Actions */}
        <div className="form-actions">
          <button type="button">Save Draft</button>
          <button type="submit">Publish Article</button>
        </div>
      </form>
    </div>
  );
};

export default CreatePost;
