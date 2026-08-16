import { Router } from "express";
import Food from "../models/Food.js";
import { listAll, getOne } from "../controllers/contentController.js";

const router = Router();

router.get("/", listAll(Food));
router.get("/:id", getOne(Food));

export default router;
