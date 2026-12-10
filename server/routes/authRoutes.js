const router = require('express').Router();
const c = require('../controllers/authController');
const auth = require('../middleware/auth');

router.post('/register', c.register);
router.post('/login', c.login);
router.get('/me', auth, c.me);
router.post('/forgot-password', c.forgotPassword);
router.get('/reset-password/:token', c.verifyToken);
router.post('/reset-password/:token', c.resetPassword);

module.exports = router;
