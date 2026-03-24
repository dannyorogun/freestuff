// routes/itemRoutes.js
const express = require("express")
const { getItems, createItem, claimItem } = require("../controllers/itemController")

const router = express.Router()
const auth = require("../middleware/authMiddleware")
const upload = require("../middleware/uploads")


router.post("/", upload.single("image"), createItem)

// Public routes — no auth for now
router.get("/", getItems)
router.put("/:id/claim", auth, claimItem)


module.exports = router