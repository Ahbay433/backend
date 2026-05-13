import supabase from "../../config/supabaseClient.js"

export const getQuizQuestions = async (req, res) => {
  try {
    // 1. Fetch 10 random words for questions
    // Note: Supabase doesn't have a direct 'RANDOM' order easily, 
    // so we'll fetch a larger set and shuffle or use a technique.
    // For now, let's fetch 40 words to have enough for distractors too.
    const { data: words, error } = await supabase
      .from("words")
      .select("*")
      .limit(40)

    if (error || !words || words.length < 4) {
      return res.status(400).json({ message: "Not enough words in database to generate a quiz." })
    }

    // Shuffle words
    const shuffled = words.sort(() => 0.5 - Math.random())
    
    // Pick first 10 as questions
    const quizQuestions = shuffled.slice(0, 10).map((word, index) => {
      // Pick 3 random distractors from the remaining words
      const distractors = words
        .filter(w => w.id !== word.id)
        .sort(() => 0.5 - Math.random())
        .slice(0, 3)
        .map(w => w.marathi)

      const options = [word.marathi, ...distractors].sort(() => 0.5 - Math.random())

      return {
        id: index + 1,
        question: `What is the meaning of "${word.english}" in Marathi?`,
        options: options,
        correctAnswer: word.marathi,
        englishWord: word.english
      }
    })

    res.status(200).json(quizQuestions)

  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}