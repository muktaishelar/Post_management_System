import { useEffect, useState } from "react";

import Header from "../component/Header";
import PostCard from "../component/PostCard";
import Pagination from "../component/Pagination";

import seedPosts from "../utils/seedPosts";

function PostList() {

  const [posts, setPosts] = useState([]);

  const [search, setSearch] = useState("");

  const [author, setAuthor] = useState("");

  const [currentPage, setCurrentPage] = useState(1);

  const postsPerPage = 5;

  useEffect(() => {

    const stored = localStorage.getItem("posts");

    if (stored) {

      // eslint-disable-next-line react-hooks/set-state-in-effect
      setPosts(JSON.parse(stored));

    } else {

      localStorage.setItem(
        "posts",
        JSON.stringify(seedPosts)
      );

      setPosts(seedPosts);

    }

  }, []);

  function deletePost(id) {

    const confirmDelete = window.confirm(
      "Are you sure?"
    );

    if (!confirmDelete) return;

    const updated = posts.filter(
      (post) => post.id !== id
    );

    setPosts(updated);

    localStorage.setItem(
      "posts",
      JSON.stringify(updated)
    );
  }

  const filteredPosts = posts.filter((post) => {

    const titleMatch = post.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const authorMatch =
      author === ""
        ? true
        : post.author === author;

    return titleMatch && authorMatch;
  });

  const authors = [
    ...new Set(posts.map((post) => post.author)),
  ];

  const lastIndex = currentPage * postsPerPage;

  const firstIndex = lastIndex - postsPerPage;

  const currentPosts = filteredPosts.slice(
    firstIndex,
    lastIndex
  );

  const totalPages = Math.ceil(
    filteredPosts.length / postsPerPage
  );

  return (
    <>
      <Header />

      <div className="container mt-4">

        <h2>All Posts</h2>

        <div className="row mb-4">

          <div className="col-md-6">

            <input
              className="form-control"
              placeholder="Search by title..."
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
            />

          </div>

          <div className="col-md-6">

            <select
              className="form-select"
              value={author}
              onChange={(e) =>
                setAuthor(e.target.value)
              }
            >

              <option value="">
                All Authors
              </option>

              {authors.map((author) => (
                <option
                  key={author}
                  value={author}
                >
                  {author}
                </option>
              ))}

            </select>

          </div>

        </div>

        {currentPosts.length === 0 ? (

          <div className="alert alert-warning">

            No Posts Found

          </div>

        ) : (

          currentPosts.map((post) => (

            <PostCard
              key={post.id}
              post={post}
              onDelete={deletePost}
            />

          ))

        )}

        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          setCurrentPage={setCurrentPage}
        />

      </div>
    </>
  );
}

export default PostList;