export const getSynonyms = async (req, res) => {
  try {
    const { word } = req.params

    const response = await fetch(`https://api.datamuse.com/words?rel_syn=${word}`)
    const data = await response.json()

    const synonyms = data.map(item => item.word)

    res.status(200).json({
      word,
      synonyms: synonyms.slice(0, 10) // Limit to top 10
    })

  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}