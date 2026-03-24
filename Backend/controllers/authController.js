// controllers/authController.js
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")
const { User } = require("../models")

const generateToken = (user) => {
  return jwt.sign({ id: user.id }, "secretkey", {
    expiresIn: "7d"
  })
}

// REGISTER
exports.register = async (req, res) => {
  try {
    const { email, password } = req.body

    const hashedPassword = await bcrypt.hash(password, 10)

    const user = await User.create({
      email,
      password: hashedPassword
    })

    res.json({ token: generateToken(user) })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}

// LOGIN
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body

    const user = await User.findOne({ where: { email } })

    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({ error: "Invalid credentials" })
    }

    res.json({ token: generateToken(user) })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}