import express from "express"
import cors from "cors"
import dotenv from "dotenv"

import authRoutes from "./routes/authRoutes.js"
import wordRoutes from "./routes/wordRoutes.js"
import translationRoutes from "./routes/translationRoutes.js"
import synonymRoutes from "./routes/synonymRoutes.js"
import antonymRoutes from "./routes/antonymRoutes.js"
import quizRoutes from "./routes/quizRoutes.js"
import dailyWordRoutes from "./routes/dailyWordRoutes.js"
import grammarRoutes from "./routes/grammarRoutes.js"
import idiomRoutes from "./routes/idiomRoutes.js"
import uiRoutes from "./routes/uiRoutes.js"
import gameRoutes from "./routes/gameRoutes.js"

dotenv.config()

const app = express()

app.use(cors())
app.use(express.json())

app.use("/api/auth", authRoutes)
app.use("/api/words", wordRoutes)
app.use("/api/translate", translationRoutes)
app.use("/api/synonyms", synonymRoutes)
app.use("/api/antonyms", antonymRoutes)
app.use("/api/quiz", quizRoutes)
app.use("/api/daily-word", dailyWordRoutes)
app.use("/api/grammar", grammarRoutes)
app.use("/api/idioms", idiomRoutes)
app.use("/api/ui", uiRoutes)
app.use("/api/games", gameRoutes)

app.get("/", (req, res) => {
  res.send("Translate Backend Running 🚀")
})

const PORT = process.env.PORT || 5000

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})

export default app