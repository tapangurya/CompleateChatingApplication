require("dotenv").config();

const express = require("express");
const http = require("http");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const cookieParser = require("cookie-parser");
const mongoSanitize = require("express-mongo-sanitize");
const rateLimit = require("express-rate-limit");

const connectDB = require("./src/config/DBconnect");
const indexRouter = require("./src/routes/index");
const swaggerUi = require("swagger-ui-express");
const swaggerSpec = require("./src/config/swagger.config");
const passport = require("passport");
const passportConfig = require("./src/config/pasport");



class App {
  constructor() {
    this.app = express();
    this.server = http.createServer(this.app);

    this.connectDatabase();
    this.initializeMiddlewares();
    this.initializeRateLimiter();
    this.initializeRoutes();
    this.initializeSwaggerDocuments();
    this.initialize404Handler();
    this.initializeErrorHandler();
  }


  // ================= Database =================
  async connectDatabase() {
    try {
      await connectDB();
      console.log("✅ Database Connected");
    } catch (error) {
      console.error("❌ Database connection failed:", error.message);
      process.exit(1);
    }
  }

  // ================= Middleware =================
  initializeMiddlewares() {
    this.app.use((req, res, next) => {
      console.log(`\n📩 Incoming Request: ${req.method} ${req.originalUrl}`);
      next();
    });

    this.app.use(helmet());

    this.app.use(
      cors({
        origin: process.env.CLIENT_URL || "*",
        credentials: true,
      }),
    );

    this.app.use(express.json());
    this.app.use(express.urlencoded({ extended: true }));
    this.app.use(cookieParser());

    // Fix for Express 5 + express-mongo-sanitize
    // this.app.use((req, res, next) => {
    //   Object.defineProperty(req, "query", {
    //     value: { ...req.query },
    //     writable: true,
    //     configurable: true,
    //     enumerable: true,
    //   });
    //   next();
    // });
    this.app.use((req, res, next) => {
      Object.defineProperty(req, "query", {
        value: { ...req.query },
        writable: true,
      });
      next();
    });

    this.app.use(mongoSanitize());

    // Logger
    this.app.use(morgan("dev"));

    // Passport
    passportConfig(passport);
    this.app.use(passport.initialize());

  }


  // ================= Rate Limiter =================
  initializeRateLimiter() {
    const limiter = rateLimit({
      windowMs: 15 * 60 * 1000,
      max: 100,
      message: "Too many requests from this IP, please try again later.",
    });

    this.app.use("/api", limiter);
  }

  // ================= Routes =================
  initializeRoutes() {
    this.app.use("/api", indexRouter);
  }

  // ================= Swagger Documents =================
  initializeSwaggerDocuments() {
    this.app.use("/api/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
    console.log(`📄 Swagger Docs available at ${process.env.BASE_URL}/api/docs`);
  }


  // ================= 404 Handler =================
  initialize404Handler() {
    this.app.use((req, res) => {
      res.status(404).json({
        success: false,
        message: "Route not found",
      });
    });
  }

  // ================= Global Error Handler =================
  initializeErrorHandler() {
    this.app.use((err, req, res, next) => {
      console.error(err.stack);

      res.status(err.status || 500).json({
        success: false,
        message: err.message || "Internal Server Error",
      });
    });
  }

  // ================= Shutdown Helper =================
  gracefulShutdown(signal) {
    console.log(`🛑 Received ${signal}. Shutting down server...`);
    this.server.close(() => {
      console.log("✅ Server closed");
      if (signal === "SIGUSR2") {
        process.kill(process.pid, "SIGUSR2");
      } else {
        process.exit(0);
      }
    });

    // Force exit if connections stay open too long
    setTimeout(() => {
      console.error(
        "⚠️ Could not close connections in time, forcefully shutting down"
      );
      process.exit(1);
    }, 2000);
  }

  // ================= Start Server =================
  listen() {
    const PORT = process.env.PORT || 4000;

    this.server.listen(PORT, () => {
      console.log(`🚀 Server running on ${PORT}`);
    });

    process.on("SIGINT", () => this.gracefulShutdown("SIGINT"));
    process.on("SIGTERM", () => this.gracefulShutdown("SIGTERM"));
    process.once("SIGUSR2", () => this.gracefulShutdown("SIGUSR2"));
  }
}

const app = new App();
app.listen();
