const jwt = require('jsonwebtoken');
const HttpCodes = require('../utils/httpCodes');

const authMiddleware = (req, res, next) => {
    const token = req.header('Authorization')?.replace('Bearer ', '');

    if (!token) {
        return res.json({
            status: HttpCodes.API_FAILURE,
            msg: req.__('api.errors.UnauthorizedRequest'),
            code: HttpCodes.UNAUTHORIZED,
            data: {}
        });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();
    } catch (error) {
        return res.json({
            status: HttpCodes.API_FAILURE,
            msg: req.__('api.errors.UnauthorizedRequest'),
            code: HttpCodes.UNAUTHORIZED,
            data: {}
        });
    }
};

const adminMiddleware = (req, res, next) => {
    if (!req.user || req.user.eRole !== 'admin') {
        return res.json({
            status: HttpCodes.API_FAILURE,
            msg: req.__('api.errors.UnauthorizedRequest'),
            code: HttpCodes.UNAUTHORIZED,
            data: {}
        });
    }
    next();
};

module.exports = { authMiddleware, adminMiddleware };
