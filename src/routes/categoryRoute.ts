import express  from "express";
import { getCategory, saveCategory } from "../controllers/categoryControllers";

const router = express.Router();

router.get("/", getCategory);
router.post("/", saveCategory);


export default router;
