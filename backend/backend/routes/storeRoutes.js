const express = require('express');
const router = express.Router();
const storeController = require('../controllers/storeController');

router.post('/', storeController.addStore);
router.get('/', storeController.getStores);
router.get('/:id', storeController.getStoreById);

module.exports = router;
