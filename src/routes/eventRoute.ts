import express  from "express";
import { getEvents, saveEvents } from "../controllers/eventController";

const router = express.Router();

router.get("/", getEvents);
router.post("/", saveEvents);


export default router;
