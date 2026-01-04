const AuthService = require('../services/authService');
const { CommonResponse } = require('../utils/commonResponse');

class AuthController {
    constructor() {
        this.authService = new AuthService();
        this.register = this.register.bind(this);
        this.login = this.login.bind(this);
        this.getProfile = this.getProfile.bind(this);
        this.updateProfile = this.updateProfile.bind(this);
        this.deleteUser = this.deleteUser.bind(this);
    }

    async register(req, res) {
        this.authService.register(req, async (error, result) => {
            await CommonResponse(res, error, result);
        });
    }

    async login(req, res) {
        this.authService.login(req, async (error, result) => {
            await CommonResponse(res, error, result);
        });
    }

    async getProfile(req, res) {
        this.authService.getProfile(req, async (error, result) => {
            await CommonResponse(res, error, result);
        });
    }

    async updateProfile(req, res) {
        this.authService.updateProfile(req, async (error, result) => {
            await CommonResponse(res, error, result);
        });
    }

    async deleteUser(req, res) {
        this.authService.deleteUser(req, async (error, result) => {
            await CommonResponse(res, error, result);
        });
    }
}

module.exports = new AuthController();
