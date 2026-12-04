import type { Application, Request, Response } from "express";
import express from 'express';
import sendResponse from "./utils/sendResponse";
import globalErrorHandler from "./middleware/error.middleware";
import { authRoute } from "./modules/auth/auth.route";
import { eventRoute } from "./modules/event/event.route";
import { bookingRoute } from "./modules/booking/booking.route";

const app: Application = express();

app.use(express.json());
app.use(express.text());
app.use(express.urlencoded({extended: true}));

app.use("/api/v1/auth", authRoute);
app.use("/api/v1/events", eventRoute);
app.use("/api/v1/bookings", bookingRoute);

app.get("/", (req: Request, res: Response) => {
    sendResponse(res, {
        statusCode: 200,
        success: true,
        message: "This is root route",
    });
});

// global error handling middleware
app.use(globalErrorHandler);

export default app;