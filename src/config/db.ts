import { Pool } from "pg";
import config from "./env";

export const pool = new Pool({
  connectionString: config.connection_string,
});

export const initDB = async () => {
  try {
    await pool.query(`
            CREATE TABLE IF NOT EXISTS users(
                id SERIAL PRIMARY KEY,
                name VARCHAR(255) NOT NULL,
                email VARCHAR(255) UNIQUE NOT NULL,
                password VARCHAR(255) NOT NULL,
                role VARCHAR(20) DEFAULT 'attendee' NOT NULL,

                created_at TIMESTAMP DEFAULT NOW(),
                updated_at TIMESTAMP DEFAULT NOW()
            );
        `);

    await pool.query(`
            CREATE TABLE IF NOT EXISTS events(
                id SERIAL PRIMARY KEY,
                title VARCHAR(255) NOT NULL,
                description VARCHAR(255) NOT NULL,
                category VARCHAR(255) NOT NULL,
                date TIMESTAMP NOT NULL,
                location VARCHAR(255) NOT NULL,
                total_seats INT CHECK (total_seats > 0) NOT NULL,
                available_seats INT CHECK (available_seats >= 0 AND available_seats <= total_seats) NOT NULL,
                price DECIMAL(10, 2) CHECK (price > 0) NOT NULL,
                organizer_id INT UNIQUE REFERENCES users(id) ON DELETE CASCADE ON UPDATE CASCADE,

                created_at TIMESTAMP DEFAULT NOW(),
                updated_at TIMESTAMP DEFAULT NOW()
            );
        `);

    await pool.query(`
            CREATE TABLE IF NOT EXISTS bookings(
                id SERIAL PRIMARY KEY,
                event_id INT UNIQUE REFERENCES events(id) ON DELETE CASCADE ON UPDATE CASCADE,
                attendee_id INT UNIQUE REFERENCES users(id) ON DELETE CASCADE ON UPDATE CASCADE,
                tickets_booked INT CHECK (tickets_booked > 0) NOT NULL,
                total_price DECIMAL(10, 2) NOT NULL,
                status VARCHAR(20) DEFAULT 'confirmed' NOT NULL,

                created_at TIMESTAMP DEFAULT NOW(),
                updated_at TIMESTAMP DEFAULT NOW()
            );
        `);

    console.log("Database Connected.");
  } catch (error) {
    console.log(error);
  }
};
