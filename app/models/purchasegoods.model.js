module.exports = (sequelize, Sequelize) => {
  const PurchaseGoods = sequelize.define("purchase_goods", {
    quantity: {
      type: Sequelize.INTEGER,
      allowNull: false,
      defaultValue: 1
    },
    price_at_purchase: {
      type: Sequelize.DECIMAL(10, 2),
      allowNull: false
    }
  });
  return PurchaseGoods;
};
