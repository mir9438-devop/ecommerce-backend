const { Category, Subcategory } = require('../models');

const HttpCodes = require('../utils/httpCodes');

class CategoryService {
    constructor() {
        this.createCategory = this.createCategory.bind(this);
        this.getAllCategories = this.getAllCategories.bind(this);
        this.updateCategory = this.updateCategory.bind(this);
        this.deleteCategory = this.deleteCategory.bind(this);
        this.createSubcategory = this.createSubcategory.bind(this);
        this.getAllSubcategories = this.getAllSubcategories.bind(this);
        this.updateSubcategory = this.updateSubcategory.bind(this);
        this.deleteSubcategory = this.deleteSubcategory.bind(this);
    }

    async createCategory(req, callback) {
        try {
            const { vCategoryName, txDescription } = req.body;

            const category = await Category.create({
                vCategoryName,
                txDescription,
                iCreatedAt: Date.now(),
                iUpdatedAt: Date.now()
            });
            return callback(null, {
                status: HttpCodes.API_SUCCESS,
                msg: req.__('api.msg.CreateCategorySuccess'),
                code: HttpCodes.CREATED,
                data: category
            });
        } catch (error) {
            return callback(null, {
                status: HttpCodes.API_FAILURE,
                msg: req.__('api.errors.ApiFailed'),
                code: HttpCodes.INTERNAL_SERVER_ERROR,
                data: error
            });
        }
    }

    async getAllCategories(req, callback) {
        try {
            const categories = await Category.findAll({ include: [Subcategory] });
            return callback(null, {
                status: HttpCodes.API_SUCCESS,
                msg: req.__('api.msg.GetCategoriesSuccess'),
                code: HttpCodes.OK,
                data: categories
            });
        } catch (error) {
            return callback(null, {
                status: HttpCodes.API_FAILURE,
                msg: req.__('api.errors.ApiFailed'),
                code: HttpCodes.INTERNAL_SERVER_ERROR,
                data: error
            });
        }
    }

    async updateCategory(req, callback) {
        try {
            console.log("check");

            const id = req.params.id;
            const { vCategoryName, txDescription } = req.body;
            const category = await Category.findByPk(id);
            if (!category) {
                return callback(null, {
                    status: HttpCodes.API_FAILURE,
                    msg: req.__('api.errors.CategoryNotFound'),
                    code: HttpCodes.NOT_FOUND,
                    data: {}
                });
            }
            if (vCategoryName) category.vCategoryName = vCategoryName;
            if (txDescription) category.txDescription = txDescription;
            category.iUpdatedAt = Date.now();
            await category.save();
            return callback(null, {
                status: HttpCodes.API_SUCCESS,
                msg: req.__('api.msg.UpdateCategorySuccess'),
                code: HttpCodes.OK,
                data: category
            });
        } catch (error) {
            return callback(null, {
                status: HttpCodes.API_FAILURE,
                msg: req.__('api.errors.ApiFailed'),
                code: HttpCodes.INTERNAL_SERVER_ERROR,
                data: error
            });
        }
    }

    async deleteCategory(req, callback) {
        try {
            const iCategoryId = req.params.iCategoryId;
            const category = await Category.findByPk(iCategoryId);
            if (!category) {
                return callback(null, {
                    status: HttpCodes.API_FAILURE,
                    msg: req.__('api.errors.CategoryNotFound'),
                    code: HttpCodes.NOT_FOUND,
                    data: {}
                });
            }
            await category.destroy();
            return callback(null, {
                status: HttpCodes.API_SUCCESS,
                msg: req.__('api.msg.DeleteCategorySuccess'),
                code: HttpCodes.OK,
                data: {}
            });
        } catch (error) {
            return callback(null, {
                status: HttpCodes.API_FAILURE,
                msg: req.__('api.errors.ApiFailed'),
                code: HttpCodes.INTERNAL_SERVER_ERROR,
                data: error
            });
        }
    }

    // Subcategory methods
    async createSubcategory(req, callback) {
        try {
            const { vSubCategoryName, iCategoryId } = req.body;
            const category = await Category.findByPk(iCategoryId);
            if (!category) {
                return callback(null, {
                    status: HttpCodes.API_FAILURE,
                    msg: req.__('api.errors.ParentCategoryNotFound'),
                    code: HttpCodes.BAD_REQUEST,
                    data: {}
                });
            }

            const sub = await Subcategory.create({
                vSubCategoryName,
                iCategoryId,
                iCreatedAt: Date.now(),
                iUpdatedAt: Date.now()
            });
            return callback(null, {
                status: HttpCodes.API_SUCCESS,
                msg: req.__('api.msg.CreateSubcategorySuccess'),
                code: HttpCodes.CREATED,
                data: sub
            });
        } catch (error) {
            return callback(null, {
                status: HttpCodes.API_FAILURE,
                msg: req.__('api.errors.ApiFailed'),
                code: HttpCodes.INTERNAL_SERVER_ERROR,
                data: error
            });
        }
    }

    async getAllSubcategories(req, callback) {
        try {
            const subs = await Subcategory.findAll();
            return callback(null, {
                status: HttpCodes.API_SUCCESS,
                msg: req.__('api.msg.GetSubcategoriesSuccess'),
                code: HttpCodes.OK,
                data: subs
            });
        } catch (error) {
            return callback(null, {
                status: HttpCodes.API_FAILURE,
                msg: req.__('api.errors.ApiFailed'),
                code: HttpCodes.INTERNAL_SERVER_ERROR,
                data: error
            });
        }
    }

    async updateSubcategory(req, callback) {
        try {
            const iSubCategoryId = req.params.iSubCategoryId;
            const { vSubCategoryName, iCategoryId } = req.body;
            const sub = await Subcategory.findByPk(iSubCategoryId);
            if (!sub) {
                return callback(null, {
                    status: HttpCodes.API_FAILURE,
                    msg: req.__('api.errors.SubcategoryNotFound'),
                    code: HttpCodes.NOT_FOUND,
                    data: {}
                });
            }
            if (vSubCategoryName) sub.vSubCategoryName = vSubCategoryName;
            if (iCategoryId) sub.iCategoryId = iCategoryId;
            sub.iUpdatedAt = Date.now();
            await sub.save();
            return callback(null, {
                status: HttpCodes.API_SUCCESS,
                msg: req.__('api.msg.UpdateSubcategorySuccess'),
                code: HttpCodes.OK,
                data: sub
            });
        } catch (error) {
            return callback(null, {
                status: HttpCodes.API_FAILURE,
                msg: req.__('api.errors.ApiFailed'),
                code: HttpCodes.INTERNAL_SERVER_ERROR,
                data: error
            });
        }
    }

    async deleteSubcategory(req, callback) {
        try {
            const iSubCategoryId = req.params.iSubCategoryId;
            const sub = await Subcategory.findByPk(iSubCategoryId);
            if (!sub) {
                return callback(null, {
                    status: HttpCodes.API_FAILURE,
                    msg: req.__('api.errors.SubcategoryNotFound'),
                    code: HttpCodes.NOT_FOUND,
                    data: {}
                });
            }
            await sub.destroy();
            return callback(null, {
                status: HttpCodes.API_SUCCESS,
                msg: req.__('api.msg.DeleteSubcategorySuccess'),
                code: HttpCodes.OK,
                data: {}
            });
        } catch (error) {
            return callback(null, {
                status: HttpCodes.API_FAILURE,
                msg: req.__('api.errors.ApiFailed'),
                code: HttpCodes.INTERNAL_SERVER_ERROR,
                data: error
            });
        }
    }
}

module.exports = CategoryService;
