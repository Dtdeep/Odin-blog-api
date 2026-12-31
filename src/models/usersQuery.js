import { prisma } from "../lib/prisma.js";

export const findUserById = async (id) => {
  const user = await prisma.user.findUnique({
    where: { user_id: Number(id) },
  });
  return user;
};

export const createUser = async (email, phashword, display_name) => {
  const createdUser = await prisma.user.create({
    data: {
      email,
      phashword,
      display_name,
    },
  });
  return createdUser;
};

export const findByEmail = async (email) => {
  const user = await prisma.user.findUnique({ where: { email } });

  return user;
};

export const findByDisplayName = async (display_name) => {
  const user = await prisma.user.findUnique({ where: { display_name } });
  return user;
};
