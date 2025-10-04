const UserModels = require("../models/userModel");

const getUsers = async (req, res) => {
  try {
    const users = await UserModels.getAllUsers();
    res.status(200).json(users);
  } catch (err) {
    console.log(err);
    const message = { error: "Something went wrong" };
    res.status(500).json(message);
  }
};

module.exports = { getUsers };
