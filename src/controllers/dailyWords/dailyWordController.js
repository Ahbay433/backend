import supabase from "../../config/supabaseClient.js"

export const getDailyWord = async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("words")
      .select("*")
      .limit(100) // Fetch a pool

    if (error || !data || data.length === 0) {
      return res.status(404).json({ message: "No words found" })
    }

    // Pick a random word from the pool
    const dailyWord = data[Math.floor(Math.random() * data.length)]

    res.status(200).json(dailyWord)

  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}