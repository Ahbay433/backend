import supabase from "../../config/supabaseClient.js"

export const getAllGrammarRules = async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("grammar")
      .select("*")

    if (error) {
      return res.status(500).json({ error: error.message })
    }

    res.status(200).json(data)

  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}
