const { DB_HOST, DB_PORT, DB_NAME } = process.env;

export const env = {
  PORT: Number(process.env.PORT) || 3000,
  MONGO_URI: DB_HOST && DB_PORT && DB_NAME ? `mongodb://${DB_HOST}:${DB_PORT}/${DB_NAME}` : "",
  JWT_SECRET: process.env.JWT_SECRET || "change-me",
  JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN || "1d",
};
