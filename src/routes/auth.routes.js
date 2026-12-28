const express = require('express');
const { controllerRegisterUser,
     controllerUserLogin,
     controllerAuthorLogin,
     controllerAdminLogin,
      getMe, controllerRegisterAuthor } = require('../controllers/auth.controller');
const { protect } = require('../middlewares/auth.middleware');

const router = express.Router();

router.post('/register-user', controllerRegisterUser);
router.post('/register-author', controllerRegisterAuthor);
router.post('/login-user', controllerUserLogin);
router.post('/login-author', controllerAuthorLogin);
router.post('/login-admin', controllerAdminLogin);
router.get('/me', protect, getMe);

module.exports = router;