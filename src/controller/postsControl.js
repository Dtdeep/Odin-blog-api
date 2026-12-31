import { prisma } from "../lib/prisma.js";
import * as postQuery from "../models/postsQuery.js";
import { param, body, matchedData, validationResult } from "express-validator";
export const validatePost = [
  body("title")
    .isString()
    .withMessage("Title is required")
    .bail()
    .trim()
    .notEmpty()
    .withMessage("Title is required")
    .bail()
    .isLength({ max: 256 })
    .withMessage("Title must be 256 characters or less"),

  body("content")
    .isString()
    .withMessage("Content is required")
    .bail()
    .trim()
    .notEmpty()
    .withMessage("Content is required")
    .bail()
    .isLength({ max: 512 })
    .withMessage("Content must be 512 characters or less"),

  body("published")
    .exists()
    .withMessage("Published is required")
    .bail()
    .isBoolean()
    .withMessage("Published must be true or false")
    .toBoolean(),

  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }
    next();
  },
];

export const validatePostId = [
  param("postid")
    .isInt({ min: 1, max: 2147483647 })
    .withMessage("Invalid post ID")
    .toInt(),

  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }
    next();
  },
];

export const createNewPost = [
  validatePost,
  async (req, res) => {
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
  },
];

export const getAllPosts = async (req, res) => {
  const allPosts = await postQuery.getAllPosts();
  console.log(allPosts);
  res.status(200).json({ sucess: true, posts: allPosts });
};

export const editPost = [
  validatePostId,
  validatePost,
  async (req, res) => {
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
  },
];

export const deletePost = [
  validatePostId,
  async (req, res) => {
    const postId = req.params.postid;
    const deletedPost = await postQuery.deletePostById(postId);
    res
      .status(200)
      .json({ success: true, message: "Successfully deleted the post" });
  },
];

export const getPost = [
  validatePostId,
  async (req, res) => {
    const postId = req.params.postid;
    const post = await postQuery.getPostById(postId);
    if (post) {
      res.status(201).json({ success: true, post });
      return;
    }
    res.status(404).json({ success: false, message: "Post does not exist" });
  },
];
