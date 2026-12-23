import { Router } from "express";
import handJewelControllers from "../controllers/handJewelControllers.js";
import auth from "../middleware/auth.js";
import admin from "../middleware/admin.js";


const router = Router()

router.post("/createItems", auth.authUser, handJewelControllers.create)
router.get("/getone", handJewelControllers.GetOne)
router.get("/get", handJewelControllers.GetAll)
router.patch("/patch/:id", auth.authUser,admin.checkAdmin, handJewelControllers.PatchHandJewel)
router.delete("/delete/:id",auth.authUser,admin.checkAdmin, handJewelControllers.DeleteHandJewel)

export default router