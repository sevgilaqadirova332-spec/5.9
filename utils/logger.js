// const winston = require("winston");
const { createLogger, format, transports } = require("winston");
const { simple, colorize, timestamp, combine } = format;
require("winston-mongodb");
const logger = createLogger({
  level: "debug",
  format: combine(
    timestamp(),
    simple()
  ),
  transports: [
    new transports.MongoDB({ db: process.env.MONGO_URI }),
  ],
});

module.exports = logger;
