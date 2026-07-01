require("dotenv").config();

const http = require("http");

const app = require("./src/app");
const connectDatabase = require("./src/config/database");
const { initSocket } = require("./src/sockets");

const PORT = process.env.PORT || 5000;

// Create HTTP server
const server = http.createServer(app);

// Initialize Socket.io
initSocket(server);

// Only connect to the database and start the server when not testing
if (process.env.NODE_ENV !== "test") {
  connectDatabase()
    .then(() => {
      server.listen(PORT, () => {
        console.log(`🚀 Server running on port ${PORT}`);
      });
    })
    .catch((error) => {
      console.error("❌ Failed to start server");
      console.error(error.message);
      process.exit(1);
    });
}

module.exports = server;