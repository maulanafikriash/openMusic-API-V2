const express = require("express");
const SongsHandler = require("../handler/songs");

module.exports = ({ service, validator }) => {
  const router = express.Router();
  const handler = new SongsHandler(service, validator);

  router.post("/songs", handler.postSong);
  router.get("/songs", handler.getSongs);
  router.get("/songs/:id", handler.getSongById);
  router.put("/songs/:id", handler.putSongById);
  router.delete("/songs/:id", handler.deleteSongById);

  return router;
};
