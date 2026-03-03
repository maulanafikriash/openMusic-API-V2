const express = require("express");
const PlaylistsHandler = require("../handler/playlists");

module.exports = ({ playlistsService, songsService, validator, auth }) => {
  const router = express.Router();
  const handler = new PlaylistsHandler(
    playlistsService,
    songsService,
    validator,
  );

  router.post("/playlists", auth, handler.postPlaylist);
  router.get("/playlists", auth, handler.getPlaylists);
  router.delete("/playlists/:id", auth, handler.deletePlaylistById);

  router.post("/playlists/:id/songs", auth, handler.postPlaylistSongById);
  router.get("/playlists/:id/songs", auth, handler.getPlaylistSongsById);
  router.delete("/playlists/:id/songs", auth, handler.deletePlaylistSongsById);

  router.get(
    "/playlists/:id/activities",
    auth,
    handler.getPlaylistActivitiesById,
  );

  return router;
};
