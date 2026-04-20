module.exports = (sequelize, Sequelize) => {
  const Purchase = sequelize.define("purchase", {
    purchase_date: {
      type: Sequelize.DATE,
      allowNull: false,
      defaultValue: Sequelize.NOW
    },
    total_amount: {
      type: Sequelize.DECIMAL(10, 2),
      defaultValue: 0
    }
  });
  return Purchase;
};
