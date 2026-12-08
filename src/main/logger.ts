import pino from "pino";

const logger = pino({}, pino.destination({ sync: true }));

export { logger };
