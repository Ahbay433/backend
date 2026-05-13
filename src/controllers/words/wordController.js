import supabase from "../../config/supabaseClient.js"

// Get all words
export const getAllWords = async (req, res) => {

  try {

    const { data, error } = await supabase
      .from("words")
      .select("*")

    if (error) {
      return res.status(500).json({
        error: error.message
      })
    }

    res.status(200).json(data)

  } catch (error) {

    res.status(500).json({
      error: error.message
    })
  }
}

// Search word
export const searchWord = async (req, res) => {

  try {

    const { q } = req.query

    const { data, error } = await supabase
      .from("words")
      .select("*")
      .ilike("english", `%${q}%`)

    if (error) {
      return res.status(500).json({
        error: error.message
      })
    }

    res.status(200).json(data)

  } catch (error) {

    res.status(500).json({
      error: error.message
    })
  }
}

// Add word
export const addWord = async (req, res) => {

  try {

    const {
      english,
      marathi,
      pronunciation,
      category

    } = req.body

    const { data, error } = await supabase
      .from("words")
      .insert([
        {
          english,
          marathi,
          pronunciation,
          category
        }
      ])
      .select()

    if (error) {
      return res.status(500).json({
        error: error.message
      })
    }

    res.status(201).json(data)

  } catch (error) {

    res.status(500).json({
      error: error.message
    })
  }
}

// Delete word
export const deleteWord = async (req, res) => {

  try {

    const { id } = req.params

    const { error } = await supabase
      .from("words")
      .delete()
      .eq("id", id)

    if (error) {
      return res.status(500).json({
        error: error.message
      })
    }

    res.status(200).json({
      message: "Word deleted successfully"
    })

  } catch (error) {

    res.status(500).json({
      error: error.message
    })
  }
}