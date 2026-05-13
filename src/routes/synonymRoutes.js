import express from "express"
import { getSynonyms } from "../controllers/synonyms/synonymController.js"

const router = express.Router()

router.get("/:word", getSynonyms)

export default router