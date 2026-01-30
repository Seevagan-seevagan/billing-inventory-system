const express = require('express');
const { createInvoice, getInvoices, getInvoice } = require('../controllers/invoice.controller');
const { auth } = require('../middleware/auth.middleware');
const router = express.Router();

router.use(auth);

router.post('/', createInvoice);
router.get('/', getInvoices);
router.get('/:id', getInvoice);

module.exports = router;
