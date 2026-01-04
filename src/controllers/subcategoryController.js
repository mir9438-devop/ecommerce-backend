const CategoryService = require('../services/categoryService');
const { CommonResponse } = require('../utils/commonResponse');

class SubcategoryController {
    constructor() {
        this.categoryService = new CategoryService();
        this.createSubcategory = this.createSubcategory.bind(this);
        this.getSubcategories = this.getSubcategories.bind(this);
        this.updateSubcategory = this.updateSubcategory.bind(this);
        this.deleteSubcategory = this.deleteSubcategory.bind(this);
    }

    async createSubcategory(req, res) {
        this.categoryService.createSubcategory(req, async (error, result) => {
            await CommonResponse(res, error, result);
        });
    }

    async getSubcategories(req, res) {
        this.categoryService.getAllSubcategories(req, async (error, result) => {
            await CommonResponse(res, error, result);
        });
    }

    async updateSubcategory(req, res) {
        this.categoryService.updateSubcategory(req, async (error, result) => {
            await CommonResponse(res, error, result);
        });
    }

    async deleteSubcategory(req, res) {
        this.categoryService.deleteSubcategory(req, async (error, result) => {
            await CommonResponse(res, error, result);
        });
    }
}

module.exports = new SubcategoryController();
