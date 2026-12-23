import { Router } from "express";
import UserControllers from "../controllers/UserControllers.js";
import auth from "../middleware/auth.js";
import admin from "../middleware/admin.js";


const router = Router()

router.post("/registration", UserControllers.register)
router.post("/login", UserControllers.login)
router.delete("/delete/:id", auth.authUser,  admin.checkAdmin, UserControllers.delete)
router.get('/me' , auth.authUser , UserControllers.getMe )
router.patch("/patch/:id", admin.checkAdmin,UserControllers.patch)

export default router