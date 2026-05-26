const express = require('express');
const ProductController = require('../controller/ProductControllers');

const router = express.Router();

router.post('/create-product',ProductController.createProduct)
router.get('/get-product',ProductController.getAllProduct)
router.get('/get-product/:id',ProductController.getProductById)
router.put('/update-product/:id',ProductController.updateProduct)
router.put('/soft-delete-product/:id',ProductController.softDelete)

module.exports = router