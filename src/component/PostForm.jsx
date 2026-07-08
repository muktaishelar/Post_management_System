import { useState } from "react";
import { validatePost } from "../utils/validators";

function PostForm({ initialData, onSubmit }) {

  const [post, setPost] = useState(
    initialData || {
      title: "",
      author: "",
      content: "",
      tags: ""
    }
  );

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {

    const { name, value } = e.target;

    setPost({
      ...post,
      [name]: value
    });

  };

  const handleSubmit = (e) => {

    e.preventDefault();

    const validationErrors = validatePost(post);

    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) return;

    onSubmit(post);

  };

  return (

    <form onSubmit={handleSubmit}>

      <div className="mb-3">

        <label>Title</label>

        <input
          type="text"
          name="title"
          className="form-control"
          value={post.title}
          onChange={handleChange}
        />

        {errors.title && (
          <small className="text-danger">
            {errors.title}
          </small>
        )}

      </div>

      <div className="mb-3">

        <label>Author</label>

        <input
          type="text"
          name="author"
          className="form-control"
          value={post.author}
          onChange={handleChange}
        />

        {errors.author && (
          <small className="text-danger">
            {errors.author}
          </small>
        )}

      </div>

      <div className="mb-3">

        <label>Content</label>

        <textarea
          rows="6"
          name="content"
          className="form-control"
          value={post.content}
          onChange={handleChange}
        />

        {errors.content && (
          <small className="text-danger">
            {errors.content}
          </small>
        )}

      </div>

      <div className="mb-3">

        <label>Tags</label>

        <input
          type="text"
          name="tags"
          className="form-control"
          placeholder="react,javascript,css"
          value={post.tags}
          onChange={handleChange}
        />

      </div>

      <button
        className="btn btn-success"
        type="submit"
      >
        Save Post
      </button>

    </form>

  );

}

export default PostForm;