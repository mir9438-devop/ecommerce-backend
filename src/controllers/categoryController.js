const CategoryService = require('../services/categoryService');
const { CommonResponse } = require('../utils/commonResponse');

class CategoryController {
    constructor() {
        this.categoryService = new CategoryService();
        this.createCategory = this.createCategory.bind(this);
        this.getCategories = this.getCategories.bind(this);
        this.updateCategory = this.updateCategory.bind(this);
        this.deleteCategory = this.deleteCategory.bind(this);
    }

    async createCategory(req, res) {
        this.categoryService.createCategory(req, async (error, result) => {
            await CommonResponse(res, error, result);
        });
    }

    async getCategories(req, res) {
        this.categoryService.getAllCategories(req, async (error, result) => {
            await CommonResponse(res, error, result);
        });
    }

    async updateCategory(req, res) {
        this.categoryService.updateCategory(req, async (error, result) => {
            await CommonResponse(res, error, result);
        });
    }

    async deleteCategory(req, res) {
        this.categoryService.deleteCategory(req, async (error, result) => {
            await CommonResponse(res, error, result);
        });
    }
}

module.exports = new CategoryController();
