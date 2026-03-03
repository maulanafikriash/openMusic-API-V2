const express = require('express');
const AlbumsHandler = require('../handler/albums');

module.exports = ({ service, validator }) => {
  const router = express.Router();
  const handler = new AlbumsHandler(service, validator);

  router.post('/albums', handler.postAlbum);
  router.get('/albums/:id', handler.getAlbumById);
  router.put('/albums/:id', handler.putAlbumById);
  router.delete('/albums/:id', handler.deleteAlbumById);

  return router;
};
