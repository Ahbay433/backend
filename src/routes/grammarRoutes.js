import express from "express"
import { getAllGrammarRules } from "../controllers/grammar/grammarController.js"

const router = express.Router()

router.get("/", getAllGrammarRules)

export default router
