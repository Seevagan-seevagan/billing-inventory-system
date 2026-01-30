const express = require('express');
const { createCustomer, getCustomers, getCustomer, updateCustomer, deleteCustomer } = require('../controllers/customer.controller');
const { auth } = require('../middleware/auth.middleware');
const router = express.Router();

router.use(auth); // All routes protected

router.post('/', createCustomer);
router.get('/', getCustomers);
router.get('/:id', getCustomer);
router.put('/:id', updateCustomer);
router.delete('/:id', deleteCustomer);

module.exports = router;
