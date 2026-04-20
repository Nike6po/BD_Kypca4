module.exports = (db) => {
  // GoodsGroup -> Goods (один ко многим)
  db.GoodsGroup.hasMany(db.Goods);
  db.Goods.belongsTo(db.GoodsGroup);

  // Pricelist -> PricelistGoods (один ко многим)
  db.Pricelist.hasMany(db.PricelistGoods);
  db.PricelistGoods.belongsTo(db.Pricelist);

  // Goods -> PricelistGoods (один ко многим)
  db.Goods.hasMany(db.PricelistGoods);
  db.PricelistGoods.belongsTo(db.Goods);

  // Purchase -> PurchaseGoods (один ко многим)
  db.Purchase.hasMany(db.PurchaseGoods);
  db.PurchaseGoods.belongsTo(db.Purchase);

  // Goods -> PurchaseGoods (один ко многим)
  db.Goods.hasMany(db.PurchaseGoods);
  db.PurchaseGoods.belongsTo(db.Goods);
};
