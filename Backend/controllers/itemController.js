const { Item } = require("../models")



exports.getItems = async (req, res) => {
  try {
    const items = await Item.findAll()
    res.json(items)
  } catch (error) {
    console.error("ERROR:", error)
    res.status(500).json({ error: "Server error" })
  }
}

exports.createItem = async (req, res) => {
  try {
    const { title, description } = req.body

    console.log("FILE:", req.file) // 👈 debug

    const item = await Item.create({
      title,
      description,
      image: req.file ? req.file.filename : null, // ✅ THIS LINE IS CRITICAL
      userId: req.user?.id
    })

    res.json(item)
  } catch (error) {
    console.error(error)
    res.status(500).json(error)
  }
}

// controller
exports.claimItem = async (req, res) => {
  const item = await Item.findByPk(req.params.id)

  item.claimed = true
  await item.save()

  res.json(item)
}