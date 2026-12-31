import { prisma } from "../lib/prisma.js";
import * as postQuery from "../models/postsQuery.js";

export const createNewPost = async (req, res) => {
  const { title, content, published } = req.body;
  const userid = req.user.user_id;
  const createdPost = await postQuery.createNewPost(
    userid,
    title,
    content,
    published,
  );
  console.log("Successfully created a new post!", createdPost);
  res.status(201).json({
    success: true,
    message: "Successfully created a new post!",
  });
};

export const getAllPosts = async (req, res) => {
  const allPosts = await postQuery.getAllPosts();
  console.log(allPosts);
  res.status(200).json({ sucess: true, posts: allPosts });
};

export const editPost = async (req, res) => {
  const postId = req.params.postid;
  const { title, content, published } = req.body;
  const editedPost = await postQuery.editPostById(
    postId,
    title,
    content,
    published,
  );
  console.log(editedPost);
  res.status(200).json({ sucess: true, message: `Sucessfully edited post` });
};

export const deletePost = async (req, res) => {
  const postId = req.params.postid;
  const deletedPost = await postQuery.deletePostById(postId);
  res
    .status(200)
    .json({ success: true, message: "Successfully deleted the post" });
};

export const getPost = async (req, res) => {
  const postId = req.params.postid;
  const post = await postQuery.findPostById(postId);
  console.log("get this nig", postId);
  if (post) {
    res.status(201).json({ success: true, post });
    return;
  }
  res.status(404).json({ success: false, message: "Post does not exist" });
};
