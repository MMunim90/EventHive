import type { IEvent, IQuery } from "./event.interface";
import { eventRepository } from "./event.repository";

const createEventsIntoDB = async(payload: IEvent, organizer_id: number) => {

    const {total_seats} = payload;
    let available_seats = total_seats;

    const event = await eventRepository.createEventQuery(payload, available_seats, organizer_id);

    return event;
}

const getEventsFromDB = async(query: IQuery) => {
    const result = await eventRepository.getEventQuery(query);

    return result;
}

const getSingleEventsFromDB = async(id:string) => {
    const result = await eventRepository.getSingleEventQuery(id);

    return result;
}

const updateEventOnDB = async(id: string, payload: Partial<IEvent>) => {
    const result = await eventRepository.updateEventQuery(id, payload);

    return result;
}

export const eventService = {
    createEventsIntoDB,
    getEventsFromDB,
    getSingleEventsFromDB,
    updateEventOnDB,
}