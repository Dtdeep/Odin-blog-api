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
