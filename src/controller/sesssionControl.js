import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import * as userQuery from "../models/usersQuery.js";
import * as utils from "../lib/utils.js";
import { body, matchedData, validationResult } from "express-validator";

export const validateUser = [
  body("display_name")
    .trim()
    .notEmpty()
    .withMessage("Display name is required")
    .bail()
    .isLength({ max: 256 })
    .withMessage("Display name is too long")
    .bail()
    .custom(async (display_name) => {
      const user = await userQuery.findByDisplayName(display_name);
      if (user) throw new Error("Display name is already taken");
    }),

  body("email")
    .trim()
    .notEmpty()
    .withMessage("Email is required")
    .bail()
    .isEmail()
    .withMessage("Invalid email")
    .bail()
    .toLowerCase()
    .custom(async (email) => {
      const user = await userQuery.findByEmail(email);
      if (user) throw new Error("Email is already in use");
    }),

  body("password")
    .notEmpty()
    .withMessage("Password is required")
    .bail()
    .isLength({ min: 8, max: 72 })
    .withMessage("Password must be 8 to 72 characters"),

  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }
    next();
  },
];

export const validateLogin = [
  body("email")
    .trim()
    .notEmpty()
    .withMessage("Email is required")
    .bail()
    .isEmail()
    .withMessage("Invalid email")
    .bail()
    .toLowerCase(),

  body("password").notEmpty().withMessage("Password is required"),

  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }
    next();
  },
];

export const postLogin = [
  validateLogin,
  async (req, res) => {
    const { email, password } = matchedData(req);
    const user = await userQuery.findByEmail(email);
    if (!user) {
      res.status(401).json({ success: false, message: "could not find user" });
    }
    const isValid = await bcrypt.compare(password, user.phashword);
    if (isValid) {
      const tokenObject = utils.issueJWT(user);
      res.status(200).json({
        success: true,
        user: user,
        token: tokenObject.token,
        expiresIn: tokenObject.expires,
      });
    } else {
      res.status(401).json({
        success: false,
        msg: "You entered the wrong username or password",
      });
    }
    console.log(email, password);
  },
];

export const postSignUp = [
  validateUser,
  async (req, res) => {
    const { email, password, display_name } = matchedData(req);
    const phashword = await bcrypt.hash(password, 10);
    const newUser = await userQuery.createUser(email, phashword, display_name);
    console.log("Created User", newUser);
    const jwtToken = utils.issueJWT(newUser);
    res.status(200).json({
      success: true,
      user: newUser,
      token: jwtToken.token,
      expiresIn: jwtToken.expires,
    });
  },
];

export const getProtected = (req, res) => {
  res.status(200).json({ success: true, message: "You are authorized" });
};
