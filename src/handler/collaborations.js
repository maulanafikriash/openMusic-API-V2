class CollaborationsHandler {
  constructor(
    collaborationsService,
    playlistsService,
    usersService,
    validator,
  ) {
    this._collaborationsService = collaborationsService;
    this._playlistsService = playlistsService;
    this._usersService = usersService;
    this._validator = validator;

    this.postCollaboration = this.postCollaboration.bind(this);
    this.deleteCollaboration = this.deleteCollaboration.bind(this);
  }

  async postCollaboration(req, res, next) {
    try {
      this._validator.validateCollaborationPayload(req.body);

      const { id: credentialId } = req.auth.credentials;
      const { playlistId, userId } = req.body;

      await this._playlistsService.verifyPlaylistOwner(
        playlistId,
        credentialId,
      );
      await this._usersService.getUserById(userId);

      const collaborationId =
        await this._collaborationsService.addCollaboration(playlistId, userId);

      return res.status(201).json({
        status: "success",
        message: "Kolaborasi berhasil ditambahkan",
        data: {
          collaborationId,
        },
      });
    } catch (error) {
      next(error);
    }
  }

  async deleteCollaboration(req, res, next) {
    try {
      this._validator.validateCollaborationPayload(req.body);

      const { id: credentialId } = req.auth.credentials;
      const { playlistId, userId } = req.body;

      await this._playlistsService.verifyPlaylistOwner(
        playlistId,
        credentialId,
      );
      await this._collaborationsService.deleteCollaboration(playlistId, userId);

      return res.json({
        status: "success",
        message: "Kolaborasi berhasil dihapus",
      });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = CollaborationsHandler;
