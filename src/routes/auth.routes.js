const express = require('express');
const { controllerRegisterUser,
     controllerUserLogin,
     controllerAuthorLogin,
     controllerAdminLogin,
      getMe, controllerRegisterAuthor } = require('../controllers/auth.controller');
const { protect } = require('../middlewares/auth.middleware');
const authorizedRoles = require('../middlewares/rbac.middleware')
const upload = require('../middlewares/upload.middleware')

const router = express.Router();

router.post('/register-user',upload.single('avatar'), controllerRegisterUser);
router.post('/register-author', upload.single('avatar'), controllerRegisterAuthor);
router.post('/login-user', controllerUserLogin);
router.post('/login-author', controllerAuthorLogin);
router.post('/login-admin', controllerAdminLogin);
router.get('/me', protect,authorizedRoles('user'), getMe);

module.exports = router;