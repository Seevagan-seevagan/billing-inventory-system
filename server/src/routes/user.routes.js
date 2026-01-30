const express = require('express');
const { createUser, getUsers, getUser, updateUser, deleteUser } = require('../controllers/user.controller');
const { auth, checkRole } = require('../middleware/auth.middleware');
const router = express.Router();

// All routes protected and Admin only
router.use(auth, checkRole(['ADMIN']));

router.post('/', createUser);
router.get('/', getUsers);
router.get('/:id', getUser);
router.put('/:id', updateUser);
router.delete('/:id', deleteUser);

module.exports = router;
