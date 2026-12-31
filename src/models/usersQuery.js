import { prisma } from "../lib/prisma.js";

export const findUserById = (id) => {
  const user = prisma.user.findUnique({
    where: { id: id },
  });
  return user;
};

export const createUser = (email, phashword, display_name) => {
  const createdUser = prisma.user.create({
    data: {
      email,
      phashword,
      display_name,
    },
  });
  return createdUser;
};

export const findByEmail = (email) => {
  const user = prisma.user.findUnique({ where: { email } });

  return user;
};

export const findByDisplayName = (display_name) => {
  const user = prisma.user.findUnique({ where: { display_name } });
  return user;
};
