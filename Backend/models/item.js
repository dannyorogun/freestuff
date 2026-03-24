module.exports = (sequelize, DataTypes) => {
  const Item = sequelize.define("Item", {
    title: DataTypes.STRING,
    description: DataTypes.TEXT,
    image: {
      type: DataTypes.STRING,
      allowNull: true
    },
    claimed: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    }
  })

  Item.associate = models => {
    Item.belongsTo(models.User)
  }

  return Item
}