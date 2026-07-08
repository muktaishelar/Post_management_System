import { Link, useParams } from "react-router-dom";
import Header from "../component/Header";

function PostView() {

  const { id } = useParams();

  const posts =
    JSON.parse(localStorage.getItem("posts")) || [];

  const post =
    posts.find(post => post.id === id);

  if (!post) {

    return (

      <>
        <Header />

        <div className="container mt-5">

          <h3>Post Not Found</h3>

        </div>

      </>

    );

  }

  return (

    <>

      <Header />

      <div className="container mt-4">

        <h2>{post.title}</h2>

        <p>

          <strong>Author:</strong>

          {" "}

          {post.author}

        </p>

        <p>

          <strong>Created:</strong>

          {" "}

          {new Date(post.createdAt).toLocaleString()}

        </p>

        <p>

          <strong>Updated:</strong>

          {" "}

          {new Date(post.updatedAt).toLocaleString()}

        </p>

        <hr />

        <p>{post.content}</p>

        <h5>Tags</h5>

        {post.tags.map((tag, index) => (

          <span
            key={index}
            className="badge bg-primary me-2"
          >
            {tag}
          </span>

        ))}

        <br />
        <br />

        <Link
          to="/"
          className="btn btn-secondary"
        >
          Back to List
        </Link>

      </div>

    </>

  );

}

export default PostView;