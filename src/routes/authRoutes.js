const express = require('express');
const router = express.Router();
const AuthController = require('../controllers/authController');
const { authMiddleware } = require('../middleware/authMiddleware');

const { registerValidation, loginValidation, updateProfileValidation, idParamValidation } = require('../validators');

router.post('/register', registerValidation, AuthController.register);
router.post('/login', loginValidation, AuthController.login);

// Protected Routes
router.get('/profile', authMiddleware, AuthController.getProfile);
router.put('/profile', authMiddleware, updateProfileValidation, AuthController.updateProfile);
router.delete('/users/:iUserId', authMiddleware, idParamValidation, AuthController.deleteUser);

module.exports = router;
