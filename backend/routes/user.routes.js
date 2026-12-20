import express from "express";
import isAuth from "../middleware/isAuth.js";
import { editProfile, follow, getAllNotification, getCurrentUser, getProfile, markAsRead, search, suggestedUsers } from "../controllers/user.controller.js";
import { upload } from "../middleware/multer.js";

const userRouter = express.Router();  

userRouter.get("/current",isAuth,getCurrentUser);
userRouter.get("/suggested",isAuth,suggestedUsers);
userRouter.get("/getProfile/:userName",isAuth,getProfile);
userRouter.get("/follow/:targetUserId" , isAuth , follow);
userRouter.get("/search" , isAuth , search);
userRouter.get("/getAllNotifications" , isAuth , getAllNotification);
userRouter.get("/markAsRead/:notificationId" , isAuth , markAsRead);
userRouter.put("/editProfile",isAuth,upload.single("profileImage"),editProfile);


export default userRouter;
