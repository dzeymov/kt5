import { Router } from "express";
import CategoryControllers from "../controllers/CategoryControllers.js";
const router = Router()


router.post("/create" , CategoryControllers.CreateCategory)

export default router