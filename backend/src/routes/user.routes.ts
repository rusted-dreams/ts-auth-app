import express from "express";
import { createUser, signIn } from "../controller/user.controller.js";

const router: express.Router = express.Router();

router.post("/register", createUser);
router.post("/login", signIn); 

export default router;