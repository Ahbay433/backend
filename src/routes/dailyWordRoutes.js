import express from "express"
import { getDailyWord } from "../controllers/dailyWords/dailyWordController.js"

const router = express.Router()

router.get("/", getDailyWord)

export default router