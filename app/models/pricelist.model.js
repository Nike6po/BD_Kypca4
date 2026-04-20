module.exports = (sequelize, Sequelize) => {
  const Pricelist = sequelize.define("pricelist", {
    name: {
      type: Sequelize.STRING,
      allowNull: false
    },
    valid_from: {
      type: Sequelize.DATE,
      allowNull: false
    },
    valid_to: {
      type: Sequelize.DATE
    }
  });
  return Pricelist;
};
