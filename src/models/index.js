const sequelize = require('../config/database');
const User = require('./User');
const Category = require('./Category');
const Subcategory = require('./Subcategory');
const Product = require('./Product');

// Associations

// Category has many Subcategories
Category.hasMany(Subcategory, { foreignKey: 'iCategoryId', onDelete: 'CASCADE' });
Subcategory.belongsTo(Category, { foreignKey: 'iCategoryId' });

// Subcategory has many Products
Subcategory.hasMany(Product, { foreignKey: 'iSubCategoryId', onDelete: 'CASCADE' });
Product.belongsTo(Subcategory, { foreignKey: 'iSubCategoryId' });

// Export everything
module.exports = {
    sequelize,
    User,
    Category,
    Subcategory,
    Product
};
