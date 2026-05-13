import supabase from "../../config/supabaseClient.js"

export const getGameWords = async (req, res) => {
  try {
    // Fetch random words from the main 'words' table
    // For games, we need words that have enough info
    const { data: words, error } = await supabase
      .from("words")
      .select("*")
      .limit(50)

    if (error || !words || words.length === 0) {
      return res.status(404).json({ message: "No words found for games" })
    }

    // Shuffle and format for game logic
    const gameData = words.map(w => ({
      word: w.english.toUpperCase(),
      definition: w.marathi, // Fallback to Marathi meaning if English definition is missing
      synonym: w.synonym || "Related Word",
      distractors: [w.antonym || "Opposite", "Random1", "Random2"]
    })).sort(() => 0.5 - Math.random())

    res.status(200).json(gameData)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}
