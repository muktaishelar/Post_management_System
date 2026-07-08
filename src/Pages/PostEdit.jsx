import { useParams, useNavigate } from "react-router-dom";
import Header from "../component/Header";
import PostForm from "../component/PostForm";

function PostEdit() {

  const { id } = useParams();

  const navigate = useNavigate();

  const posts =
    JSON.parse(localStorage.getItem("posts")) || [];

  const existingPost =
    posts.find(post => post.id === id);

  if (!existingPost) {

    return (
      <>
        <Header />
        <div className="container mt-5">
          <h3>Post Not Found</h3>
        </div>
      </>
    );

  }

  const updatePost = (updatedData) => {

    const updatedPosts = posts.map(post => {

      if (post.id === id) {

        return {

          ...post,

          title: updatedData.title,

          author: updatedData.author,

          content: updatedData.content,

          tags: updatedData.tags
            .split(",")
            .map(tag => tag.trim()),

          updatedAt: new Date().toISOString()

        };

      }

      return post;

    });

    localStorage.setItem(
      "posts",
      JSON.stringify(updatedPosts)
    );

    navigate("/");

  };

  return (

    <>
      <Header />

      <div className="container mt-4">

        <h2>Edit Post</h2>

        <PostForm
          initialData={{
            ...existingPost,
            tags: existingPost.tags.join(", ")
          }}
          onSubmit={updatePost}
        />

      </div>

    </>

  );

}

export default PostEdit;