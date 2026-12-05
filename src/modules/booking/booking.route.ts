import { Router } from "express";
import { bookingController } from "./booking.controller";
import auth from "../../middleware/auth.middleware";
import { USER_ROLE } from "../../types";

const router = Router();

router.post("/", auth(USER_ROLE.organizer, USER_ROLE.attendee), bookingController.bookTicket);

router.get("/", auth(USER_ROLE.organizer, USER_ROLE.attendee), bookingController.getUserBookings);

router.patch("/:id/cancel", auth(USER_ROLE.organizer, USER_ROLE.attendee), bookingController.cancelBooking);

export const bookingRoute = router;