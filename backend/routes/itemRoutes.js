const express = require('express');
const { requireAdmin } = require('../controllers/authController');
const itemController = require('../controllers/itemController');

const router = express.Router();

router.route('/')
    .get(itemController.getItems)
    .post(requireAdmin, itemController.createItem);

router.route('/:id')
    .put(requireAdmin, itemController.updateItem)
    .delete(requireAdmin, itemController.deleteItem);

module.exports = router;
