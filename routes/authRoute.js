const express = require('express');
const router = express.Router();
const authController = require("../controllers/authController");

router.use((req, res, next) => {
  res.header(
    "Access-Control-Allow-Headers",
    "x-access-token, Origin, Content-Type, Accept"
  );
  next();
});

router.post(
    '/register',
    authController.register
);

router.post(
    '/login',
    authController.login
);


module.exports = router;