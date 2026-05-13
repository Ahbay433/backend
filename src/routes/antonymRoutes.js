import express from "express"
import { getAntonyms } from "../controllers/antonyms/antonymController.js"

const router = express.Router()

router.get("/:word", getAntonyms)

export default router