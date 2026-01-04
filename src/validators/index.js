const { body, param, validationResult } = require('express-validator');
const HttpCodes = require('../utils/httpCodes');
const locales = require('../locales/en.json');

const validate = (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(HttpCodes.BAD_REQUEST).json({
            status: HttpCodes.API_FAILURE,
            msg: req.__('api.errors.ValidationFailed'),
            code: HttpCodes.BAD_REQUEST,
            data: errors.array()
        });
    }
    next();
};

const messages = locales.validation;

// ID Validation for params
exports.idParamValidation = [
    param('iUserId').isInt().withMessage(messages.id_int),
    validate
];

exports.registerValidation = [
    body('vName').notEmpty().withMessage(messages.name_required),
    body('vEmail').isEmail().withMessage(messages.email_invalid),
    body('vPassword').isLength({ min: 6 }).withMessage(messages.password_length),
    validate
];

exports.loginValidation = [
    body('vEmail').isEmail().withMessage(messages.email_invalid),
    body('vPassword').notEmpty().withMessage(messages.password_required),
    validate
];

exports.updateProfileValidation = [
    body('vName').optional().notEmpty().withMessage(messages.name_required),
    body('vEmail').optional().isEmail().withMessage(messages.email_invalid),
    validate
];

exports.categoryValidation = [
    body('vCategoryName').notEmpty().withMessage(messages.name_required),
    body('txDescription').optional(),
    validate
];

exports.updateCategoryValidation = [
    param('iCategoryId').isInt().withMessage(messages.id_int),
    body('vCategoryName').optional().notEmpty().withMessage(messages.name_required),
    body('txDescription').optional(),
    validate
];

exports.categoryParamValidation = [
    param('iCategoryId').isInt().withMessage(messages.id_int),
    validate
];

exports.subCategoryParamValidation = [
    param('iSubCategoryId').isInt().withMessage(messages.id_int),
    validate
];

exports.subCategoryValidation = [
    body('vSubCategoryName').notEmpty().withMessage(messages.name_required),
    body('iCategoryId').isInt().withMessage(messages.id_int),
    validate
];

exports.updateSubCategoryValidation = [
    param('iSubCategoryId').isInt().withMessage(messages.id_int),
    body('vSubCategoryName').optional().notEmpty().withMessage(messages.name_required),
    body('iCategoryId').optional().isInt().withMessage(messages.id_int),
    validate
];

exports.productParamValidation = [
    param('iProductId').isInt().withMessage(messages.id_int),
    validate
];

exports.productValidation = [
    body('vProductName').notEmpty().withMessage(messages.name_required),
    body('fPrice').isFloat({ gt: 0 }).withMessage(messages.price_required),
    body('iSubCategoryId').isInt().withMessage(messages.subcategory_id_int),
    validate
];

exports.updateProductValidation = [
    param('iProductId').isInt().withMessage(messages.id_int),
    body('vProductName').optional().notEmpty().withMessage(messages.name_required),
    body('fPrice').optional().isFloat({ gt: 0 }).withMessage(messages.price_required),
    validate
];
