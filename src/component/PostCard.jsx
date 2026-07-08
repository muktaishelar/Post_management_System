import { Link } from "react-router-dom";

function PostCard({ post, onDelete }) {
  return (
    <div className="card shadow-sm mb-3">
      <div className="card-body">

        <h4>{post.title}</h4>

        <p className="text-muted">
          By <strong>{post.author}</strong>
        </p>

        <p>
          {post.content.length > 120
            ? post.content.substring(0, 120) + "..."
            : post.content}
        </p>

        <small className="text-secondary">
          Created:
          {" "}
          {new Date(post.createdAt).toLocaleString()}
        </small>

        <div className="mt-3">

          <Link
            to={`/posts/${post.id}`}
            className="btn btn-primary btn-sm me-2"
          >
            View
          </Link>

          <Link
            to={`/posts/${post.id}/edit`}
            className="btn btn-warning btn-sm me-2"
          >
            Edit
          </Link>

          <button
            className="btn btn-danger btn-sm"
            onClick={() => onDelete(post.id)}
          >
            Delete
          </button>

        </div>

      </div>
    </div>
  );
}

export default PostCard;