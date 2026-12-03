import dotenv from "dotenv"
import path from "path";
import type { StringValue } from "ms";

dotenv.config({
    path: path.join(process.cwd(), '.env')
});

const config = {
    port: process.env.PORT,
    connection_string: process.env.DATABASE_URL as string,
    secret_key: process.env.JWT_SECRET as string,
    expires_in: process.env.JWT_EXPIRES_IN as StringValue
};

export default config;