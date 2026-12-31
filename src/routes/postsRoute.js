import { Router } from "express";
import * as controller from "../controller/postsControl.js";
import * as validator from "../middlewares/validators/postValidations.js";
import passport from "passport";

const postsRoute = Router();

postsRoute.use(passport.authenticate("jwt", { session: false }));

postsRoute
  .route("/")
  .post(validator.validatePost, controller.createNewPost)
  .get(controller.getAllPosts);

postsRoute
  .route("/:postid")
  .get(validator.validatePostId, controller.getPost)
  .patch(validator.validatePostId, validator.validatePost, controller.editPost)
  .delete(validator.validatePostId, controller.deletePost);

export default postsRoute;
