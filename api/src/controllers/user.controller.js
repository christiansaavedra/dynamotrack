const User = require("../models/user.model");

async function getAllUsers(request, response) {
  try {
    response.send("Not implemented yet");
  } catch (error) {
    response.status(500).send(error);
  }
}

async function getUserById(request, response) {
  try {
    response.send("Not implemented yet");
  } catch (error) {
    response.status(500).send(error);
  }
}

async function createUser(request, response) {
  try {
    response.send("Not implemented yet");
  } catch (error) {
    response.status(500).send(error);
  }
}

async function updateUser(request, response) {
  try {
    response.send("Not implemented yet");
  } catch (error) {
    response.status(500).send(error);
  }
}

async function deleteUser(request, response) {
  try {
    response.send("Not implemented yet");
  } catch (error) {
    response.status(500).send(error);
  }
}

module.exports = {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
};
