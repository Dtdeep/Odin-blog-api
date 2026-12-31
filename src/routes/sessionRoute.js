import { Router } from "express";
import * as controller from "../controller/sesssionControl.js";
const session = Router();
import passport from "passport";

session.post("/login", controller.postLogin);
session.post("/register", controller.postSignUp);

export default session;
