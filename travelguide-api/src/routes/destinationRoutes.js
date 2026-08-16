import { Router } from "express";
import Destination from "../models/Destination.js";
import { listAll, getOne } from "../controllers/contentController.js";

const router = Router();

router.get("/", listAll(Destination));
router.get("/:id", getOne(Destination));

export default router;
