import { db } from "../config/db";

export const initializeDatabase = async () => {
  try {
    console.log("Initializing database tables...");
    
    // Enable uuid-ossp extension for UUID generation
    await db.query(`CREATE EXTENSION IF NOT EXISTS "uuid-ossp";`);

    // Create users table
    await db.query(`
      CREATE TABLE IF NOT EXISTS users (
        id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
        name VARCHAR(100) NOT NULL,
        email VARCHAR(100) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

    // Create habits table
    await db.query(`
      CREATE TABLE IF NOT EXISTS habits (
        id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
        user_id UUID REFERENCES users(id) ON DELETE CASCADE,
        title VARCHAR(255) NOT NULL,
        description TEXT,
        category VARCHAR(100) NOT NULL,
        frequency VARCHAR(100) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

    // Create habit_logs table
    await db.query(`
      CREATE TABLE IF NOT EXISTS habit_logs (
        id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
        habit_id UUID REFERENCES habits(id) ON DELETE CASCADE,
        completed_date DATE NOT NULL,
        status VARCHAR(50) NOT NULL,
        UNIQUE (habit_id, completed_date)
      );
    `);

    console.log("Database initialized successfully!");
  } catch (error) {
    console.error("Failed to initialize database tables:", error);
    // Do not crash the application, but log the error
  }
};