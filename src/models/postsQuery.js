import { prisma } from "../lib/prisma.js";

export const createNewPost = async (userid, title, content, published) => {
  const createdPost = await prisma.post.create({
    data: {
      post_title: title,
      post_content: content,
      is_published: published,
      author_id: userid,
    },
  });
  return createdPost;
};

export const getAllPosts = async () => {
  const allPosts = await prisma.post.findMany({
    include: { author: { select: { display_name: true } } },
  });

  return allPosts;
};

export const editPostById = async (postId, title, content, published) => {
  const editedPost = await prisma.post.update({
    where: { post_id: postId },
    data: {
      post_title: title,
      post_content: content,
      is_published: published,
    },
  });
  return editedPost;
};

export const deletePostById = async (postid) => {
  const deletedPost = await prisma.post.delete({
    where: { post_id: postid },
  });
  return deletedPost;
};

export const findPostById = async (postid) => {
  const specificPost = await prisma.post.findUnique({
    where: { post_id: postid },
    include: { author: { select: { display_name: true } } },
  });
  return specificPost;
};
