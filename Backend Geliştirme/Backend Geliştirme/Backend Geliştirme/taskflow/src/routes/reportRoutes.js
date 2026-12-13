const express = require('express');
const controller = require('../controllers/reportController');

const router = express.Router();

router.get('/completed', controller.completedCount);
router.get('/pending', controller.pendingCount);
router.get('/summary', controller.summary);

module.exports = router;
