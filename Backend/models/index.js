// models/index.js
const { Sequelize, DataTypes } = require("sequelize")
const sequelize = new Sequelize(process.env.DATABASE_URL || "postgres://orogundaniel@localhost:5432/freestuff_db")

const User = sequelize.define("User", {
  name: DataTypes.STRING,
  email: DataTypes.STRING,
  password: DataTypes.STRING
})

const Item = sequelize.define("Item", {
  title: DataTypes.STRING,
  description: DataTypes.TEXT,
  claimed: DataTypes.BOOLEAN,
  userId: DataTypes.INTEGER
})

// ✅ Associations
User.hasMany(Item, { foreignKey: "userId" })
Item.belongsTo(User, { foreignKey: "userId" })

module.exports = { sequelize, User, Item }