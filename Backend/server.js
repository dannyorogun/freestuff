// server.js
const express = require("express")
const cors = require("cors")
const itemRoutes = require("./routes/itemRoutes")
require("dotenv").config()

const app = express()
const authRoutes = require("./routes/authRoutes")
const userRoutes = require("./routes/userRoutes")


// CORS setup for React frontend
app.use(cors({
  origin: "http://localhost:5173", // React dev server
  methods: ["GET", "POST", "PUT", "DELETE"],
}))

app.use(express.json()) // parse JSON body
app.use("/uploads", express.static("uploads"))


// Routes
app.use("/api/items", itemRoutes)
app.use("/api/auth", authRoutes)
app.use("/api/users", userRoutes)


// Test route
app.get("/", (req, res) => {
  res.send("FreeStuff API running")
})


// Start server
const PORT = process.env.PORT || 5001
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})