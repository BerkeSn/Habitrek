const db = require("../models");
const Category = db.category;

exports.createCategory = async (req, res) => {
  try {
    let {name, color, icon} = req.body;

    if (!name) {
      return res.status(404).send({ message: "Kategori adı girilmesi zorunludur." });
    }

    let category = await Category.create({
        name,
        color,
        icon,
        userId:req.userId
    })

    res.status(200).send(category);
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};