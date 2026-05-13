import bcrypt from "bcryptjs"
import supabase from "../../config/supabaseClient.js"
import generateToken from "../../utils/generateToken.js"

export const adminLogin = async (req, res) => {

  try {

    const { email, password } = req.body

    const { data, error } = await supabase
      .from("admins")
      .select("*")
      .eq("email", email)
      .single()

    if (error || !data) {
      return res.status(401).json({
        message: "Admin not found"
      })
    }

    const isMatch = await bcrypt.compare(
      password,
      data.password
    )

    if (!isMatch) {
      return res.status(401).json({
        message: "Invalid credentials"
      })
    }

    res.status(200).json({
      token: generateToken(data.id),
      admin: {
        id: data.id,
        email: data.email
      }
    })

  } catch (error) {

    res.status(500).json({
      error: error.message
    })
  }
}