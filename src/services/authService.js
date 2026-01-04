const { User } = require('../models');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const HttpCodes = require('../utils/httpCodes');

class AuthService {
    constructor() {
        this.register = this.register.bind(this);
        this.login = this.login.bind(this);
        this.getProfile = this.getProfile.bind(this);
        this.updateProfile = this.updateProfile.bind(this);
        this.deleteUser = this.deleteUser.bind(this);
    }

    async register(req, callback) {
        try {
            const currentEpoch = Date.now();
            const { vName, vEmail, vPassword, eRole } = req.body;

            // Check existence
            const exists = await User.findOne({ where: { vEmail } });
            if (exists) {
                return callback(null, {
                    status: HttpCodes.API_FAILURE,
                    msg: req.__('api.errors.UserAlreadyExists'),
                    code: HttpCodes.BAD_REQUEST,
                    data: {}
                });
            }

            const salt = await bcrypt.genSalt(10);
            const hash = await bcrypt.hash(vPassword, salt);

            // Payload
            const userPayload = {
                vName,
                vEmail,
                vPassword: hash,
                eRole: eRole || 'user',
                iCreatedAt: currentEpoch,
                iUpdatedAt: currentEpoch
            };

            const newUser = await User.create({
                ...userPayload,
            });

            if (newUser) {
                return callback(null, {
                    status: HttpCodes.API_SUCCESS,
                    msg: req.__('api.msg.CreateUserSuccess'),
                    code: HttpCodes.CREATED,
                    data: { iUserId: newUser.iUserId },
                });
            } else {
                return callback(null, {
                    status: HttpCodes.API_FAILURE,
                    msg: req.__('api.msg.CreateUserFailed'),
                    code: HttpCodes.BAD_REQUEST,
                    data: {},
                });
            }

        } catch (error) {
            console.error("AuthService CreateUser Error:", error);
            return callback(null, {
                status: HttpCodes.API_FAILURE,
                msg: req.__('common.api_failed'),
                code: HttpCodes.INTERNAL_SERVER_ERROR,
                data: error
            });
        }
    }

    async login(req, callback) {
        try {
            const { vEmail, vPassword } = req.body;
            const user = await User.findOne({ where: { vEmail } });
            if (!user) {
                return callback(null, {
                    status: HttpCodes.API_FAILURE,
                    msg: "InvalidCredentials",
                    code: HttpCodes.UNAUTHORIZED,
                    data: {}
                });
            }

            const isMatch = await bcrypt.compare(vPassword, user.vPassword);
            if (!isMatch) {
                return callback(null, {
                    status: HttpCodes.API_FAILURE,
                    msg: "InvalidCredentials",
                    code: HttpCodes.UNAUTHORIZED,
                    data: {}
                });
            }

            const tokenData = this.generateToken(user);
            return callback(null, {
                status: HttpCodes.API_SUCCESS,
                msg: req.__('api.msg.LoginSuccess'),
                code: HttpCodes.OK,
                data: tokenData
            });
        } catch (error) {
            console.error("AuthService Login Error:", error);
            return callback(null, {
                status: HttpCodes.API_FAILURE,
                msg: "ApiFailed",
                code: HttpCodes.INTERNAL_SERVER_ERROR,
                data: error
            });
        }
    }

    async getProfile(req, callback) {
        try {
            const userId = req.user.iUserId;
            const user = await User.findByPk(userId, {
                attributes: { exclude: ['vPassword'] }
            });
            return callback(null, {
                status: HttpCodes.API_SUCCESS,
                msg: req.__('api.msg.GetProfileSuccess'),
                code: HttpCodes.OK,
                data: user
            });
        } catch (error) {
            return callback(null, {
                status: HttpCodes.API_FAILURE,
                msg: "ApiFailed",
                code: HttpCodes.INTERNAL_SERVER_ERROR,
                data: error
            });
        }
    }

    async updateProfile(req, callback) {
        try {
            const userId = req.user.iUserId;
            const data = req.body;
            const user = await User.findByPk(userId);
            if (!user) {
                return callback(null, {
                    status: HttpCodes.API_FAILURE,
                    msg: "UserNotFound",
                    code: HttpCodes.NOT_FOUND,
                    data: {}
                });
            }

            if (data.vName) user.vName = data.vName;
            if (data.vEmail) user.vEmail = data.vEmail;

            user.iUpdatedAt = Date.now();
            await user.save();
            return callback(null, {
                status: HttpCodes.API_SUCCESS,
                msg: req.__('api.msg.UpdateProfileSuccess'),
                code: HttpCodes.OK,
                data: user
            });
        } catch (error) {
            return callback(null, {
                status: HttpCodes.API_FAILURE,
                msg: "ApiFailed",
                code: HttpCodes.INTERNAL_SERVER_ERROR,
                data: error
            });
        }
    }

    generateToken(user) {
        const token = jwt.sign(
            { iUserId: user.iUserId, eRole: user.eRole },
            process.env.JWT_SECRET,
            { expiresIn: '1d' }
        );

        return {
            token,
            user: {
                iUserId: user.iUserId,
                vName: user.vName,
                vEmail: user.vEmail,
                eRole: user.eRole
            }
        };
    }
    async deleteUser(req, callback) {
        try {
            const iUserId = req.params.iUserId;
            const user = await User.findByPk(iUserId);
            if (!user) {
                return callback(null, {
                    status: HttpCodes.API_FAILURE,
                    msg: "UserNotFound",
                    code: HttpCodes.NOT_FOUND,
                    data: {}
                });
            }
            await user.destroy();
            return callback(null, {
                status: HttpCodes.API_SUCCESS,
                msg: req.__('api.msg.DeleteUserSuccess'),
                code: HttpCodes.OK,
                data: {}
            });
        } catch (error) {
            return callback(null, {
                status: HttpCodes.API_FAILURE,
                msg: "ApiFailed",
                code: HttpCodes.INTERNAL_SERVER_ERROR,
                data: error
            });
        }
    }
}

module.exports = AuthService;
