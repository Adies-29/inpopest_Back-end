import express from  "express";
import { getPembicara, savePembicara } from "../controllers/pembicaraControllers";

const router = express.Router();

router.get("/", getPembicara);
router.post("/", savePembicara);

export default router;