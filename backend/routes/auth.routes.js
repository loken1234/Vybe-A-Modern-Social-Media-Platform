import express from "express";
import { signUp , signIn , signOut, sendOtp, verifyOtp, resetPassword } from "../controllers/auth.controller.js";

const authrouter = express.Router();  

authrouter.post("/signup",signUp);
authrouter.post("/signin",signIn);
authrouter.post("/sendotp",sendOtp);
authrouter.post("/verifyotp",verifyOtp);
authrouter.post("/resetpassword",resetPassword);
authrouter.get("/signout",signOut);

export default authrouter;

