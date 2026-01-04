const { Product, Subcategory, sequelize } = require('../models');
const fs = require('fs');
const path = require('path');
const HttpCodes = require('../utils/httpCodes');


class ProductService {
    constructor() {
        this.createProduct = this.createProduct.bind(this);
        this.getAllProducts = this.getAllProducts.bind(this);
        this.getProduct = this.getProduct.bind(this);
        this.updateProduct = this.updateProduct.bind(this);
        this.deleteProduct = this.deleteProduct.bind(this);
        this.handleImageUpload = this.handleImageUpload.bind(this);
        this.getPrivateImage = this.getPrivateImage.bind(this);
    }

    async createProduct(req, callback) {
        const t = await sequelize.transaction();
        const file = req.file;
        console.log(file, "file");

        try {
            const { vProductName, txDescription, fPrice, iSubCategoryId } = req.body;

            // Validation
            const sub = await Subcategory.findByPk(iSubCategoryId);
            if (!sub) {
                await t.rollback();
                if (file && fs.existsSync(file.path)) fs.unlinkSync(file.path);
                return callback(null, {
                    status: HttpCodes.API_FAILURE,
                    msg: req.__('api.errors.SubcategoryNotFound'),
                    code: HttpCodes.BAD_REQUEST,
                    data: {}
                });
            }

            const product = await Product.create({
                vProductName,
                txDescription,
                fPrice,
                iSubCategoryId,
                iCreatedAt: Date.now(),
                iUpdatedAt: Date.now()
            }, { transaction: t });

            if (file) {
                const metadata = await this.handleImageUpload(product, file, t);
                await Product.update({
                    jImageMetadata: metadata
                }, { where: { iProductId: product.iProductId }, transaction: t });
            }

            await t.commit();
            return callback(null, {
                status: HttpCodes.API_SUCCESS,
                msg: req.__('api.msg.ProductCreated'),
                code: HttpCodes.CREATED,
                data: product
            });
        } catch (error) {
            await t.rollback();
            if (file && fs.existsSync(file.path)) fs.unlinkSync(file.path);
            return callback(null, {
                status: HttpCodes.API_FAILURE,
                msg: error.message || "ApiFailed",
                code: HttpCodes.INTERNAL_SERVER_ERROR,
                data: error
            });
        }
    }

    async getAllProducts(req, callback) {
        try {
            const products = await Product.findAll();
            return callback(null, {
                status: HttpCodes.API_SUCCESS,
                msg: req.__('api.msg.GetProductsSuccess'),
                code: HttpCodes.OK,
                data: products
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

    async getProduct(req, callback) {
        try {
            const iProductId = req.params.iProductId;
            const product = await Product.findByPk(iProductId);
            if (!product) {
                return callback(null, {
                    status: HttpCodes.API_FAILURE,
                    msg: req.__('api.errors.ProductNotFound'),
                    code: HttpCodes.NOT_FOUND,
                    data: {}
                });
            }
            return callback(null, {
                status: HttpCodes.API_SUCCESS,
                msg: req.__('api.msg.GetProductSuccess'),
                code: HttpCodes.OK,
                data: product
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

    async updateProduct(req, callback) {
        const file = req.file;
        try {
            const iProductId = req.params.iProductId;
            const { vProductName, txDescription, fPrice, iSubCategoryId } = req.body;
            const product = await Product.findByPk(iProductId);
            if (!product) {
                return callback(null, {
                    status: HttpCodes.API_FAILURE,
                    msg: req.__('api.errors.ProductNotFound'),
                    code: HttpCodes.NOT_FOUND,
                    data: {}
                });
            }

            if (vProductName) product.vProductName = vProductName;
            if (txDescription) product.txDescription = txDescription;
            if (fPrice) product.fPrice = fPrice;
            if (iSubCategoryId) product.iSubCategoryId = iSubCategoryId;
            product.iUpdatedAt = Date.now();

            if (file) {
                const metadata = await this.handleImageUpload(product, file);
                await Product.update({
                    jImageMetadata: metadata
                }, { where: { iProductId: product.iProductId } });
            }

            await product.save();
            return callback(null, {
                status: HttpCodes.API_SUCCESS,
                msg: req.__('api.msg.UpdateProductSuccess'),
                code: HttpCodes.OK,
                data: product
            });
        } catch (error) {
            console.log(error, "error");
            return callback(null, {
                status: HttpCodes.API_FAILURE,
                msg: req.__('api.errors.ApiFailed'),
                code: HttpCodes.INTERNAL_SERVER_ERROR,
                data: error
            });
        }
    }

    async deleteProduct(req, callback) {
        try {
            const iProductId = req.params.iProductId;
            const product = await Product.findByPk(iProductId);
            if (!product) {
                return callback(null, {
                    status: HttpCodes.API_FAILURE,
                    msg: req.__('api.errors.ProductNotFound'),
                    code: HttpCodes.NOT_FOUND,
                    data: {}
                });
            }

            // Clean up images
            const dir = path.join(__dirname, '../../public/images/products', String(iProductId));
            if (fs.existsSync(dir)) {
                fs.rmSync(dir, { recursive: true, force: true });
            }

            await product.destroy();
            return callback(null, {
                status: HttpCodes.API_SUCCESS,
                msg: req.__('api.msg.DeleteProductSuccess'),
                code: HttpCodes.OK,
                data: {}
            });
        } catch (error) {
            console.log(error, "error");
            return callback(null, {
                status: HttpCodes.API_FAILURE,
                msg: req.__('api.errors.ApiFailed'),
                code: HttpCodes.INTERNAL_SERVER_ERROR,
                data: error
            });
        }
    }

    async handleImageUpload(product, file, transaction = null) {
        const pId = product.iProductId;
        const dir = path.join(__dirname, '../../public/images/products', String(pId));

        if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

        const newPath = path.join(dir, file.filename);
        fs.renameSync(file.path, newPath);

        const meta = product.jImageMetadata || [];
        meta.push({
            filename: file.filename,
            originalName: file.originalname,
            path: `${process.env.BASE_URL}/public/images/products/${pId}/${file.filename}`,
            size: file.size
        });
        product.jImageMetadata = meta;
        await product.save({ transaction });
        return meta;
    }

    async getPrivateImage(req, callback) {
        try {
            const { iProductId, filename } = req.params;
            const product = await Product.findByPk(iProductId);

            console.log(product, "product");

            if (!product) {
                return callback(null, {
                    status: HttpCodes.API_FAILURE,
                    msg: req.__('api.errors.ProductNotFound'),
                    code: HttpCodes.NOT_FOUND,
                    data: {}
                });
            }

            // Verify if the filename exists in the product's image metadata for security
            const imageMetadata = product.jImageMetadata || [];
            console.log(imageMetadata, "imageMetadata");

            const fileExistsInMetadata = imageMetadata.find(img => img.filename === filename);
            console.log(fileExistsInMetadata, "fileExistsInMetadata");


            if (!fileExistsInMetadata) {
                return callback(null, {
                    status: HttpCodes.API_FAILURE,
                    msg: req.__('api.errors.FileNotFound'),
                    code: HttpCodes.NOT_FOUND,
                    data: {}
                });
            }

            const filePath = path.join(__dirname, '../../public/images/products', String(iProductId), filename);

            if (!fs.existsSync(filePath)) {
                return callback(null, {
                    status: HttpCodes.API_FAILURE,
                    msg: req.__('api.errors.FileNotFound'),
                    code: HttpCodes.NOT_FOUND,
                    data: {}
                });
            }

            return callback(null, {
                status: HttpCodes.API_SUCCESS,
                msg: req.__('api.msg.FileFound'),
                code: HttpCodes.OK,
                data: { filePath }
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

module.exports = ProductService;
