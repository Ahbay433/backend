import express from "express"
import { translateWord } from "../controllers/translation/translationController.js"

const router = express.Router()

router.post("/", translateWord)

export default router