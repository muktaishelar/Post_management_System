import { Link } from "react-router-dom";

function Header() {
  return (
    <nav className="navbar navbar-dark bg-dark">
      <div className="container">

        <Link className="navbar-brand" to="/">
          Post Management
        </Link>

        <Link className="btn btn-success" to="/posts/new">
          Add Post
        </Link>

      </div>
    </nav>
  );
}

export default Header;