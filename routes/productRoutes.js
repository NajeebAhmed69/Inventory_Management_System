const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const { isAdmin } = require('../middleware/adminMiddleware');
const {
    createProduct,
    updateStock,
    getProducts,
    getStockHistory
} = require('../controllers/productController');

router.post('/createProduct', protect, isAdmin, createProduct);
router.put('/stock/:id', protect, isAdmin, updateStock);
router.get('/getProducts', protect, isAdmin, getProducts);
router.get('/getStockHistory', protect, isAdmin, getStockHistory);

module.exports = router;