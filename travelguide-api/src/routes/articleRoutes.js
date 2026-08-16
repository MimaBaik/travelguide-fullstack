import { Router } from "express";
import Article from "../models/Article.js";
import { listAll, getOne } from "../controllers/contentController.js";

const router = Router();

router.get("/", listAll(Article));
router.get("/:id", getOne(Article));

export default router;
