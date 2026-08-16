import { Router } from "express";
import Hotel from "../models/Hotel.js";
import { listAll, getOne } from "../controllers/contentController.js";

const router = Router();

router.get("/", listAll(Hotel));
router.get("/:id", getOne(Hotel));

export default router;
