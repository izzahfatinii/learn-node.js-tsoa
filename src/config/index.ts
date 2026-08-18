import dotenv from "dotenv";

dotenv.config({ path: `.env.${process.env.NODE_ENV}` });

interface IConfig {
  port: number;
  nodeEnv: string;
  databaseUrl: string;
}

export const config: IConfig = {
  port: parseInt(process.env.PORT || "3000"),
  nodeEnv: process.env.NODE_ENV || "local",
  databaseUrl: process.env.DATABASE_URL || "postgresql://localhost:5432/local_db",
};
