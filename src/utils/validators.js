export const validatePost = (post) => {
  let errors = {};

  if (!post.title.trim()) {
    errors.title = "Title is required";
  }

  if (!post.author.trim()) {
    errors.author = "Author is required";
  }

  if (post.content.length < 20) {
    errors.content = "Content must be at least 20 characters";
  }

  return errors;
};