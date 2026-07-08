import { useNavigate } from "react-router-dom";
import Header from "../component/Header";
import PostForm from "../component/PostForm";

function PostCreate() {

  const navigate = useNavigate();

  const createPost = (post) => {

    const posts =
      JSON.parse(localStorage.getItem("posts")) || [];

    const newPost = {

      id: Date.now().toString(),

      title: post.title,

      author: post.author,

      content: post.content,

      tags: post.tags
        ? post.tags.split(",").map(tag => tag.trim())
        : [],

      createdAt: new Date().toISOString(),

      updatedAt: new Date().toISOString()

    };

    posts.push(newPost);

    localStorage.setItem(
      "posts",
      JSON.stringify(posts)
    );

    navigate("/");

  };

  return (

    <>
      <Header />

      <div className="container mt-4">

        <h2>Create New Post</h2>

        <PostForm onSubmit={createPost} />

      </div>

    </>

  );

}

export default PostCreate;