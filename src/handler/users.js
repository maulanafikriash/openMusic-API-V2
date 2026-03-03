class UsersHandler {
  constructor(service, validator) {
    this._service = service;
    this._validator = validator;

    this.postUser = this.postUser.bind(this);
    this.getUserById = this.getUserById.bind(this);
    this.getUsersByUsername = this.getUsersByUsername.bind(this);
  }

  async postUser(req, res, next) {
    try {
      this._validator.validateUserPayload(req.body);
      const { username, password, fullname } = req.body;

      const userId = await this._service.addUser({
        username,
        password,
        fullname,
      });

      return res.status(201).json({
        status: "success",
        message: "User berhasil ditambahkan",
        data: {
          userId,
        },
      });
    } catch (error) {
      next(error);
    }
  }

  async getUserById(req, res, next) {
    try {
      const { id } = req.params;
      const user = await this._service.getUserById(id);

      return res.json({
        status: "success",
        data: {
          user,
        },
      });
    } catch (error) {
      next(error);
    }
  }

  async getUsersByUsername(req, res, next) {
    try {
      const { username = "" } = req.query;
      const users = await this._service.getUsersByUsername(username);

      return res.json({
        status: "success",
        data: {
          users,
        },
      });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = UsersHandler;
