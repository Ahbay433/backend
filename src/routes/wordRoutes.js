import express from "express"

import {
  getAllWords,
  searchWord,
  addWord,
  deleteWord

} from "../controllers/words/wordController.js"

import adminAuthMiddleware from "../middleware/adminAuthMiddleware.js"

const router = express.Router()

router.get("/", getAllWords)
router.get("/search", searchWord)

router.post("/add", adminAuthMiddleware, addWord)
router.delete("/:id", adminAuthMiddleware, deleteWord)

export default router