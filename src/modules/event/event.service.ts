import type { IEvent } from "./event.interface";
import { eventRepository } from "./event.repository";

const createEventsIntoDB = async(payload: IEvent, organizer_id: number) => {

    const {total_seats} = payload;
    let available_seats = total_seats;

    const event = await eventRepository.createEventQuery(payload, available_seats, organizer_id);

    const currentEvent = event.rows[0];

    return event;
}

export const eventService = {
    createEventsIntoDB,
}