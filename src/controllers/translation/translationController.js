import supabase from "../../config/supabaseClient.js"

export const translateWord = async (req, res) => {
  try {
    const { text, from = "en", to = "mr" } = req.body

    if (!text) {
      return res.status(400).json({ message: "Text is required" })
    }

    // 1. Try to find in database (only if target is Marathi)
    if (to === "mr") {
      const { data, error } = await supabase
        .from("words")
        .select("*")
        .ilike("english", text)
        .single()

      if (data) {
        return res.status(200).json({
          ...data,
          translation: data.marathi,
          source: "database"
        })
      }
    }

    // 2. If not in DB, use MyMemory API fallback
    const response = await fetch(
      `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${from}|${to}`
    )
    const apiData = await response.json()

    if (apiData.responseData && apiData.responseData.translatedText) {
      const translatedText = apiData.responseData.translatedText

      return res.status(200).json({
        english: text,
        translation: translatedText,
        targetLang: to,
        source: "mymemory_api"
      })
    }

    res.status(404).json({ message: "Translation not found" })

  } catch (error) {
    console.error("Translation error:", error)
    res.status(500).json({ error: error.message })
  }
}