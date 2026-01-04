const express = require('express');
const router = express.Router();
const { createProduct, getProducts, getProductDetail, updateProduct, deleteProduct, getPrivateImage } = require('../controllers/productController');
const { authMiddleware, adminMiddleware } = require('../middleware/authMiddleware');
const upload = require('../utils/fileUpload');
const { productValidation, updateProductValidation, productParamValidation } = require('../validators');

// Product CRUD
router.post('/', authMiddleware, adminMiddleware, upload.single('image'), productValidation, createProduct);
router.get('/', getProducts);
router.get('/:iProductId', productParamValidation, getProductDetail);
router.put('/:iProductId', authMiddleware, adminMiddleware, upload.single('image'), updateProductValidation, updateProduct);
router.delete('/:iProductId', authMiddleware, adminMiddleware, productParamValidation, deleteProduct);
router.get('/:iProductId/private-image/:filename', authMiddleware, getPrivateImage);

module.exports = router;
