import express from "express";

const router = express.Router();

import{
    registerController,
    logInController,
    fetchAllUser,
    fetchAUserByIdController,
    fetchAUserByQuery,
    fetchAUserWithoutDetails,
    updateUserController,
    deleteUserController,
    deleteAUserController,
    logOutController,
} from "../controllers/user.controller.js";
import isAdmin from "../middlewares/auth.middleware.js";
import upload from "../middlewares/upload.middleware.js";
// routing 

router.post("/register",upload,registerController);
router.post("/login",logInController);
router.get("/fetch-all-users",isAdmin,fetchAllUser);
router.get("/fetch-a-user-byId/:uid",fetchAUserByIdController);
router.get("/fetch-user-byQuery",fetchAUserByQuery);
router.get("/fetch-user",fetchAUserWithoutDetails);
router.patch("/update-user/:uid",isAdmin,updateUserController);
router.delete("/user-delete",isAdmin,deleteUserController);
router.delete("/delete-a-user",isAdmin,deleteAUserController);
router.get("/log-out",logOutController);

export default router;