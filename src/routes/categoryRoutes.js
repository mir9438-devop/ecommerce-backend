const express = require('express');
const router = express.Router();
const { createCategory, getCategories, updateCategory, deleteCategory } = require('../controllers/categoryController');
const { createSubcategory, getSubcategories, updateSubcategory, deleteSubcategory } = require('../controllers/subcategoryController');
const { authMiddleware, adminMiddleware } = require('../middleware/authMiddleware');
const { categoryValidation, updateCategoryValidation, categoryParamValidation, subCategoryValidation, updateSubCategoryValidation, subCategoryParamValidation } = require('../validators');

// Category Routes
router.post('/categories', authMiddleware, adminMiddleware, categoryValidation, createCategory);
router.get('/categories', getCategories);
router.put('/categories/:iCategoryId', authMiddleware, adminMiddleware, updateCategoryValidation, updateCategory);
router.delete('/categories/:iCategoryId', authMiddleware, adminMiddleware, categoryParamValidation, deleteCategory);

// Subcategory Routes
router.post('/subcategories', authMiddleware, adminMiddleware, subCategoryValidation, createSubcategory);
router.get('/subcategories', getSubcategories);
router.put('/subcategories/:iSubCategoryId', authMiddleware, adminMiddleware, updateSubCategoryValidation, updateSubcategory);
router.delete('/subcategories/:iSubCategoryId', authMiddleware, adminMiddleware, subCategoryParamValidation, deleteSubcategory);

module.exports = router;
