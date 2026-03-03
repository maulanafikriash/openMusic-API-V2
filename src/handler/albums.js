const SongsService = require("../services/SongsService");

class AlbumsHandler {
  constructor(service, validator) {
    this._service = service;
    this._validator = validator;
    this._songService = new SongsService();

    this.postAlbum = this.postAlbum.bind(this);
    this.getAlbumById = this.getAlbumById.bind(this);
    this.putAlbumById = this.putAlbumById.bind(this);
    this.deleteAlbumById = this.deleteAlbumById.bind(this);
  }

  async postAlbum(req, res, next) {
    try {
      this._validator.validateAlbumPayload(req.body);
      const albumId = await this._service.addAlbum(req.body);

      return res.status(201).json({
        status: "success",
        message: "Album berhasil ditambahkan",
        data: {
          albumId,
        },
      });
    } catch (error) {
      next(error);
    }
  }

  async getAlbumById(req, res, next) {
    try {
      const { id } = req.params;
      const album = await this._service.getAlbumById(id);
      const songs = await this._songService.getSongsByAlbumId(id);

      // data album + lagu
      album.songs = songs;

      return res.json({
        status: "success",
        data: {
          album,
        },
      });
    } catch (error) {
      next(error);
    }
  }

  async putAlbumById(req, res, next) {
    try {
      this._validator.validateAlbumPayload(req.body);
      const { id } = req.params;

      await this._service.editAlbumById(id, req.body);

      return res.json({
        status: "success",
        message: "Album berhasil diperbarui",
      });
    } catch (error) {
      next(error);
    }
  }

  async deleteAlbumById(req, res, next) {
    try {
      const { id } = req.params;
      await this._service.deleteAlbumById(id);

      return res.json({
        status: "success",
        message: "Album berhasil dihapus",
      });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = AlbumsHandler;
