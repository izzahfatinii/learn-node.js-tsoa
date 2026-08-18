import morgan from "morgan";
import express from "express";

export const logger = (app: express.Application) => {
  if (process.env.NODE_ENV === "development") {
    app.use(morgan("dev"));
  }
};
