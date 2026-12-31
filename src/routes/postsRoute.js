import { Router } from "express";
import * as controller from "../controller/postsControl.js";
import passport from "passport";

const postsRoute = Router();

postsRoute.use(passport.authenticate("jwt", { session: false }));

postsRoute
  .route("/")
  .post(controller.createNewPost)
  .get(controller.getAllPosts);

postsRoute
  .route("/:postid")
  .get(controller.getPost)
  .patch(controller.editPost)
  .delete(controller.deletePost);

export default postsRoute;
