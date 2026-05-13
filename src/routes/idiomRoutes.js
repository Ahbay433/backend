import express from "express"
import { getAllIdioms } from "../controllers/idioms/idiomController.js"

const router = express.Router()

router.get("/", getAllIdioms)

export default router
