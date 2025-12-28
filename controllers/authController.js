const db = require("../models");
const User = db.user;
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

// 1. KAYIT OLMA (REGISTER)
exports.register = async (req, res) => {
  try {
    let { username, email, password } = req.body;

    let user = await User.create({
      username,
      email,
      password
    });

    res.status(201).send({
      message: "Kayıt başarılı! Şimdi giriş yapabilirsin.",
      userId: user.id
    });

  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};

// 2. GİRİŞ YAPMA (LOGIN)
exports.login = async (req, res) => {
  try {
    let { email, password } = req.body;

    let user = await User.findOne({ where: { email: email } });
    if (!user) {
      return res.status(404).send({ message: "Kullanıcı bulunamadı." });
    }

    let passwordIsValid = await bcrypt.compare(password, user.password);
    if (!passwordIsValid) {
      return res.status(401).send({ message: "Hatalı şifre!" });
    }

    let token = jwt.sign(
      { id: user.id },
      process.env.JWT_SECRET,
      {
        algorithm: 'HS256',
        allowInsecureKeySizes: true, 
        expiresIn: 3600, // 1 Saat (3600 saniye) geçerli
      }
    );

    res.status(200).send({
      id: user.id,
      username: user.username,
      email: user.email,
      accessToken: token // İşte front-end'in kullanacağı anahtar bu!
    });

  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};