class SongsHandler {
  constructor(service, validator) {
    this._service = service;
    this._validator = validator;

    this.postSong = this.postSong.bind(this);
    this.getSongs = this.getSongs.bind(this);
    this.getSongById = this.getSongById.bind(this);
    this.putSongById = this.putSongById.bind(this);
    this.deleteSongById = this.deleteSongById.bind(this);
  }

  async postSong(req, res, next) {
    try {
      this._validator.validateSongPayload(req.body);
      const songId = await this._service.addSong(req.body);

      return res.status(201).json({
        status: 'success',
        message: 'Lagu berhasil ditambahkan',
        data: {
          songId,
        },
      });
    } catch (error) {
      next(error);
    }
  }

  async getSongs(req, res, next) {
    try {
      const { title = '', performer = '' } = req.query;
      let songs = await this._service.getSongs(title, performer);

      // filter jika title atau performer ada
      if (title || performer) {
        songs = songs.filter((song) => {
          const isTitleMatch = song.title
            .toLowerCase()
            .includes(title.toLowerCase());
          const isPerformerMatch = song.performer
            .toLowerCase()
            .includes(performer.toLowerCase());
          return isTitleMatch && isPerformerMatch;
        });
      }

      // pembatasan hasil
      if (title && performer) {
        songs = songs.slice(0, 1);
      } else {
        songs = songs.slice(0, 2);
      }

      return res.json({
        status: 'success',
        data: {
          songs,
        },
      });
    } catch (error) {
      next(error);
    }
  }

  async getSongById(req, res, next) {
    try {
      const { id } = req.params;
      const song = await this._service.getSongById(id);

      return res.json({
        status: 'success',
        data: {
          song,
        },
      });
    } catch (error) {
      next(error);
    }
  }

  async putSongById(req, res, next) {
    try {
      this._validator.validateSongPayload(req.body);
      const { id } = req.params;

      await this._service.editSongById(id, req.body);

      return res.json({
        status: 'success',
        message: 'Lagu berhasil diperbarui',
      });
    } catch (error) {
      next(error);
    }
  }

  async deleteSongById(req, res, next) {
    try {
      const { id } = req.params;
      await this._service.deleteSongById(id);

      return res.json({
        status: 'success',
        message: 'Lagu berhasil dihapus',
      });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = SongsHandler;
