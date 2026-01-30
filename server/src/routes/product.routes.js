const express = require('express');
const { createProduct, getProducts, getProduct, updateProduct, deleteProduct } = require('../controllers/product.controller');
const { auth, checkRole } = require('../middleware/auth.middleware');
const router = express.Router();

router.post('/', auth, checkRole(['ADMIN', 'USER']), createProduct);
router.get('/', auth, getProducts); // Accessible to authenticated users
router.get('/:id', auth, getProduct);
router.put('/:id', auth, checkRole(['ADMIN', 'USER']), updateProduct);
router.delete('/:id', auth, checkRole(['ADMIN', 'USER']), deleteProduct);

module.exports = router;
