class PlaylistsHandler {
  constructor(playlistsService, songsService, validator) {
    this._playlistsService = playlistsService;
    this._songsService = songsService;
    this._validator = validator;

    this.postPlaylist = this.postPlaylist.bind(this);
    this.getPlaylists = this.getPlaylists.bind(this);
    this.deletePlaylistById = this.deletePlaylistById.bind(this);
    this.postPlaylistSongById = this.postPlaylistSongById.bind(this);
    this.getPlaylistSongsById = this.getPlaylistSongsById.bind(this);
    this.deletePlaylistSongsById = this.deletePlaylistSongsById.bind(this);
    this.getPlaylistActivitiesById = this.getPlaylistActivitiesById.bind(this);
  }

  async postPlaylist(req, res, next) {
    try {
      this._validator.validatePlaylistPayload(req.body);

      const { name } = req.body;
      const { id: credentialId } = req.auth.credentials;
      const playlistId = await this._playlistsService.addPlaylist({
        name,
        owner: credentialId,
      });

      return res.status(201).json({
        status: "success",
        message: "Playlist berhasil ditambahkan",
        data: {
          playlistId,
        },
      });
    } catch (error) {
      next(error);
    }
  }

  async getPlaylists(req, res, next) {
    try {
      const { id: credentialId } = req.auth.credentials;
      const playlists = await this._playlistsService.getPlaylists(credentialId);

      return res.json({
        status: "success",
        data: {
          playlists,
        },
      });
    } catch (error) {
      next(error);
    }
  }

  async deletePlaylistById(req, res, next) {
    try {
      const { id } = req.params;
      const { id: credentialId } = req.auth.credentials;
      await this._playlistsService.verifyPlaylistOwner(id, credentialId);
      await this._playlistsService.deletePlaylistById(id);

      return res.json({
        status: "success",
        message: "Playlist berhasil dihapus",
      });
    } catch (error) {
      next(error);
    }
  }

  async postPlaylistSongById(req, res, next) {
    try {
      this._validator.validateSongPlaylistPayload(req.body);

      const { songId } = req.body;
      await this._songsService.getSongById(songId);

      const { id: playlistId } = req.params;
      const { id: credentialId } = req.auth.credentials;

      await this._playlistsService.verifyPlaylistAccess(
        playlistId,
        credentialId,
      );
      await this._playlistsService.addSongToPlaylist(playlistId, songId);
      await this._playlistsService.addActivity(
        playlistId,
        songId,
        credentialId,
        "add",
      );

      return res.status(201).json({
        status: "success",
        message: "Musik berhasil ditambahkan ke dalam playlist",
      });
    } catch (error) {
      next(error);
    }
  }

  async getPlaylistSongsById(req, res, next) {
    try {
      const { id } = req.params;
      const { id: credentialId } = req.auth.credentials;

      const playlist = await this._playlistsService.getPlaylistSongsById(
        id,
        credentialId,
      );

      return res.json({
        status: "success",
        data: {
          playlist,
        },
      });
    } catch (error) {
      next(error);
    }
  }

  async deletePlaylistSongsById(req, res, next) {
    try {
      this._validator.validateSongPlaylistPayload(req.body);

      const { id } = req.params;
      const { songId } = req.body;
      const { id: credentialId } = req.auth.credentials;

      await this._playlistsService.verifyPlaylistAccess(id, credentialId);
      await this._playlistsService.deleteSongFromPlaylist(id, songId);
      await this._playlistsService.addActivity(
        id,
        songId,
        credentialId,
        "delete",
      );

      return res.json({
        status: "success",
        message: "Musik berhasil dihapus dari playlist",
      });
    } catch (error) {
      next(error);
    }
  }

  async getPlaylistActivitiesById(req, res, next) {
    try {
      const { id } = req.params;
      const { id: credentialId } = req.auth.credentials;
      await this._playlistsService.verifyPlaylistAccess(id, credentialId);

      const activities =
        await this._playlistsService.getPlaylistActivitiesById(id);

      return res.json({
        status: "success",
        data: {
          playlistId: id,
          activities,
        },
      });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = PlaylistsHandler;
