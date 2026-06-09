const express = require('express');
const router = express.Router();
const InMemoryController = require('../controller/inMemoryController')


router.get('/in-memory',InMemoryController.getInMemoryData)
router.post('/in-memory/create',InMemoryController.postInMemoryData)

module.exports = router