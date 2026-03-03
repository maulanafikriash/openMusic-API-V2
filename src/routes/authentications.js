const express = require("express");
const AuthenticationsHandler = require("../handler/authentications");

module.exports = ({
  authenticationsService,
  usersService,
  tokenManager,
  validator,
}) => {
  const router = express.Router();
  const handler = new AuthenticationsHandler(
    authenticationsService,
    usersService,
    tokenManager,
    validator,
  );

  router.post("/authentications", handler.postAuthentication);
  router.put("/authentications", handler.putAuthentication);
  router.delete("/authentications", handler.deleteAuthentication);

  return router;
};
