const express = require('express');
const itemController = require('../controllers/itemController');

const router = express.Router();

router.route('/')
    .get(itemController.getItems)
    .post(itemController.createItem);

router.route('/:id')
    .put(itemController.updateItem)
    .delete(itemController.deleteItem);

module.exports = router;
