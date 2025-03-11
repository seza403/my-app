const router = require('express').Router();
const { registerUser } = require('../controllers/authController');

router.post('/', registerUser);

module.exports = router;
