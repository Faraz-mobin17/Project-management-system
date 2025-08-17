import http from "http";
import { createApp } from "./app.js";
import { env } from "./config/env.js";
import { connectDatabase, disconnectDatabase } from "./db/connection-db.js";
async function main() {
  try {
    await connectDatabase(); // database connections

    const port = Number(env.PORT) || 8000;
    if (!Number.isFinite(port)) {
      throw new Error("Invalid port number");
    }

    const app = createApp();
    const server = http.createServer(app);

    server.listen(port, () => {
      try {
        const addr = server.address();
        if (!addr) {
          console.error("Server address is not available.");
          return;
        }
        const bind = typeof addr === "string" ? `pipe ${addr}` : `${addr.port}`;
        console.log(`Listening on http://localhost:${bind}/`);
      } catch (error) {
        console.error("Error inside listen callback:", e);
      }
    });

    server.setTimeout(120000, (socket) => {
      console.warn("⚠️ Server timeout occurred");
      socket.end("408: Request Timeout");
    });

    server.on("error", async (error) => {
      if (error.name !== "Error") {
        console.error("An unexpected error occurred:", error);
        await disconnectDatabase();
        return;
      }
      if (error.syscall !== "listen") {
        await disconnectDatabase();
        throw error;
      }

      const bind = typeof port === "string" ? "Pipe " + port : "Port " + port;

      // handle specific listen errors with friendly messages
      switch (error.code) {
        case "EACCES":
          console.error(bind + " requires elevated privileges");
          await disconnectDatabase();
          process.exit(1);
          break;
        case "EADDRINUSE":
          console.error(bind + " is already in use");
          await disconnectDatabase();
          process.exit(1);
          break;
        default:
          await disconnectDatabase();
          throw error;
      }
    });

    process.on("warning", (warning) => {
      console.warn("⚠️ Node Warning:", warning.name, warning.message);
    });

    function shutdown(signal) {
      console.log(`\n👋 ${signal} RECEIVED. Shutting down gracefully`);
      setTimeout(() => {
        console.error("⚠️ Forcefully exiting after timeout");
        process.exit(1);
      }, 10000); // 10 seconds fallback

      server.close(async () => {
        console.log("🛑 HTTP server closed.");
        await safeDisconnect();
        console.log("✅ Cleanup complete. Exiting.");
        process.exit(0);
      });
    }

    process.on("SIGINT", () => shutdown("SIGINT"));
    process.on("SIGTERM", () => shutdown("SIGTERM"));

    process.on("uncaughtException", async (err) => {
      console.log("UNCAUGHT EXCEPTION! 💥 Shutting down...");
      console.log(err.name, err.message);
      await disconnectDatabase();
      process.exit(1);
    });

    process.on("unhandledRejection", async (err) => {
      console.log("UNHANDLED REJECTION! 💥 Shutting down...");
      console.log(err.name, err.message);
      server.close(async () => {
        await disconnectDatabase();
        process.exit(1);
      });
    });
  } catch (err) {
    console.error("Failed to start application", err);
    await disconnectDatabase();
    process.exit(1);
  }
}

main();
