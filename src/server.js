require("dotenv").config();

const express = require("express");
const cors = require("cors");
const jwt = require("jsonwebtoken");

// albums
const albumsRoutes = require("./routes/albums");
const AlbumsService = require("./services/AlbumsService");
const AlbumsValidator = require("./validator/albums");

// songs
const songsRoutes = require("./routes/songs");
const SongsService = require("./services/SongsService");
const SongsValidator = require("./validator/songs");
const ClientError = require("./exceptions/ClientError");

// users
const usersRoutes = require("./routes/users");
const UsersService = require("./services/UsersService");
const UsersValidator = require("./validator/users");

// playlists
const playlistsRoutes = require("./routes/playlists");
const PlaylistsService = require("./services/PlaylistsService");
const PlaylistsValidator = require("./validator/playlists");

// authentications
const authenticationsRoutes = require("./routes/authentications");
const AuthenticationsService = require("./services/AuthenticationsService");
const AuthenticationsValidator = require("./validator/authentications");
const TokenManager = require("./tokenize/tokenManager");

// collaborations
const collaborationsRoutes = require("./routes/collaborations");
const CollaborationsService = require("./services/CollaborationsService");
const CollaborationsValidator = require("./validator/collaborations");

const app = express();

/* ==========================
 * SERVICES
 * ========================== */
const collaborationsService = new CollaborationsService();
const albumsService = new AlbumsService();
const songsService = new SongsService();
const usersService = new UsersService();
const playlistsService = new PlaylistsService(collaborationsService);
const authenticationsService = new AuthenticationsService();

/* ==========================
 * MIDDLEWARE GLOBAL
 * ========================== */
app.use(cors({ origin: "*" }));
app.use(express.json());

/* ==========================
 * JWT AUTH MIDDLEWARE
 * ========================== */
const authenticateJwt = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({
      status: "fail",
      message: "Resource ini memerlukan autentikasi",
    });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.ACCESS_TOKEN_KEY);

    req.auth = {
      credentials: {
        id: decoded.id,
      },
    };

    next();
  } catch (error) {
    return res.status(401).json({
      status: "fail",
      message: "Token tidak valid",
    });
  }
};

/* ==========================
 * ROUTES
 * ========================== */
app.use(
  // "/albums",
  albumsRoutes({
    service: albumsService,
    validator: AlbumsValidator,
  }),
);

app.use(
  // "/songs",
  songsRoutes({
    service: songsService,
    validator: SongsValidator,
  }),
);

app.use(
  // "/users",
  usersRoutes({
    service: usersService,
    validator: UsersValidator,
  }),
);

app.use(
  // "/playlists",
  playlistsRoutes({
    playlistsService,
    songsService,
    validator: PlaylistsValidator,
    auth: authenticateJwt,
  }),
);

app.use(
  // "/authentications",
  authenticationsRoutes({
    authenticationsService,
    usersService,
    tokenManager: TokenManager,
    validator: AuthenticationsValidator,
  }),
);

app.use(
  // "/collaborations",
  collaborationsRoutes({
    collaborationsService,
    playlistsService,
    usersService,
    validator: CollaborationsValidator,
    auth: authenticateJwt,
  }),
);

/* ==========================
 * ERROR HANDLER
 * ========================== */
app.use((err, req, res, next) => {
  // ClientError (custom)
  if (err instanceof ClientError) {
    return res.status(err.statusCode).json({
      status: "fail",
      message: err.message,
    });
  }

  // error non-server
  if (err.status && err.status < 500) {
    return res.status(err.status).json({
      status: "fail",
      message: err.message,
    });
  }

  // server error
  console.error(err);
  return res.status(500).json({
    status: "error",
    message: "terjadi kegagalan pada server kami",
  });
});

/* ==========================
 * START SERVER
 * ========================== */
const PORT = process.env.PORT;
const HOST = process.env.HOST;

app.listen(PORT, HOST, () => {
  console.log(`Server berjalan pada http://${HOST}:${PORT}`);
});
