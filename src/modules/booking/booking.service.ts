import type { IBooking } from "./booking.interface";
import { bookingRepository } from "./booking.repository";

const getEvent = async(id: number) => {
    const result = bookingRepository.getEventQuery(id);

    return result;
}

const bookEventTicket = async(attendee_id: number, total_price: number, payload: IBooking) => {

    let status: string = "confirmed";

    const result = bookingRepository.bookEventTicketQuery(attendee_id, total_price, status, payload);

    return result;
}

const updateAvailableSeats = async(id: string, available_seats: number) => {
    const result = await bookingRepository.updateAvailableSeatsQuery(id, available_seats);

    return result;
}

const getUserAllBookings = async(user_id: string) => {
    const result = await bookingRepository.getUserBookingQuery(user_id);

    return result;
}

const getCancelBooking = async(id: string) => {
    const result = await bookingRepository.getCancelBookingQuery(id);

    return result;
}

const cancelEventBooking = async(id: string) => {

    let status: string = "cancelled";

    const result = await bookingRepository.cancelBookingQuery(status, id);

    return result;
}

export const bookingService = {
    getEvent,
    bookEventTicket,
    updateAvailableSeats,
    getUserAllBookings,
    getCancelBooking,
    cancelEventBooking,
}