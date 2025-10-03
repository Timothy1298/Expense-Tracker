const express = require('express');
const router = express.Router();
const reportController = require('../controllers/report.controller');
const protect = require('../middleware/auth.middleware');

router.get('/', protect, reportController.getReports);
router.post('/custom', protect, reportController.generateCustomReport);
router.get('/export/pdf', protect, reportController.exportPDF);
router.get('/export/image', protect, reportController.exportImage);

module.exports = router;
