const express = require("express");
const UsersHandler = require("../handler/users");

module.exports = ({ service, validator }) => {
  const router = express.Router();
  const handler = new UsersHandler(service, validator);

  router.post("/users", handler.postUser);
  router.get("/users/:id", handler.getUserById);
  router.get("/users", handler.getUsersByUsername);

  return router;
};
