// routes/userRoutes.js
const express = require("express")
const router = express.Router()
const auth = require("../middleware/authMiddleware")
const { Item } = require("../models")

router.get("/me/items", auth, async (req, res) => {
  const items = await Item.findAll({
    where: { userId: req.user.id }
  })

  res.json(items)
})

module.exports = router