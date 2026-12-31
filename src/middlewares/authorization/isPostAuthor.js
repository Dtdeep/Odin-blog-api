import * as postQuery from "../../models/postsQuery.js"; // use your actual filename

export const isPostAuthor = async (req, res, next) => {
  const post = await postQuery.findPostById(req.params.postid);

  if (!post) {
    return res.status(404).json({ success: false, message: "Post not found" });
  }
  if (post.author_id !== req.user.user_id) {
    return res.status(403).json({ success: false, message: "Not your post" });
  }
  next();
};
