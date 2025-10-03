const express = require('express');
const router = express.Router();
const profileController = require('../controllers/profile.controller');
const protect = require('../middleware/auth.middleware');

router.get('/', protect, profileController.getProfile);
router.put('/', protect, profileController.updateProfile);
router.put('/password', protect, profileController.changePassword);
router.post('/2fa', protect, profileController.setup2FA);
router.post('/upgrade', protect, profileController.upgradeSubscription);
router.post('/support', protect, profileController.contactSupport);

module.exports = router;
