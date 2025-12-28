const db = require("../models");
const User = db.user;

exports.getUserProfile = async (req, res) => {
  try {
    let user = await User.findByPk(req.userId, {
      attributes: { exclude: ['password'] }
    });

    if (!user) {
      return res.status(404).send({ message: "Kullanıcı bulunamadı." });
    }

    res.status(200).send(user);
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};