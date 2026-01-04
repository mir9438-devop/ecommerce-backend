const ProductService = require('../services/productService');
const { CommonResponse } = require('../utils/commonResponse');
const path = require('path');
const fs = require('fs');

class ProductController {
    constructor() {
        this.productService = new ProductService();
        this.createProduct = this.createProduct.bind(this);
        this.getProducts = this.getProducts.bind(this);
        this.getProductDetail = this.getProductDetail.bind(this);
        this.updateProduct = this.updateProduct.bind(this);
        this.deleteProduct = this.deleteProduct.bind(this);
        this.getPrivateImage = this.getPrivateImage.bind(this);
    }

    async createProduct(req, res) {
        this.productService.createProduct(req, async (error, result) => {
            await CommonResponse(res, error, result);
        });
    }

    async getProducts(req, res) {
        this.productService.getAllProducts(req, async (error, result) => {
            await CommonResponse(res, error, result);
        });
    }

    async getProductDetail(req, res) {
        this.productService.getProduct(req, async (error, result) => {
            await CommonResponse(res, error, result);
        });
    }

    async updateProduct(req, res) {
        this.productService.updateProduct(req, async (error, result) => {
            await CommonResponse(res, error, result);
        });
    }

    async deleteProduct(req, res) {
        this.productService.deleteProduct(req, async (error, result) => {
            await CommonResponse(res, error, result);
        });
    }

    async getPrivateImage(req, res) {
        this.productService.getPrivateImage(req, async (error, result) => {
            if (error || result.status !== 1) {
                return CommonResponse(res, error, result);
            }
            res.sendFile(result.data.filePath);
        });
    }
}

module.exports = new ProductController();
