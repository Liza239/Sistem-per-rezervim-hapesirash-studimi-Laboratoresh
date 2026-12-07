import { Sequelize } from "sequelize";

const sequelize = new Sequelize(process.env.DATABASE_URL, { logging: false });

export async function connectDB() {
    await sequelize.authenticate();
    await import("../models/index.js");
    await sequelize.sync();
    console.log("Database connected");
}