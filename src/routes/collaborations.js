const express = require("express");
const CollaborationsHandler = require("../handler/collaborations");

module.exports = ({
  collaborationsService,
  playlistsService,
  usersService,
  validator,
  auth,
}) => {
  const router = express.Router();
  const handler = new CollaborationsHandler(
    collaborationsService,
    playlistsService,
    usersService,
    validator,
  );

  router.post("/collaborations", auth, handler.postCollaboration);
  router.delete("/collaborations", auth, handler.deleteCollaboration);

  return router;
};
