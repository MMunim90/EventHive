import type { IEvent, IQuery } from "./event.interface";
import { eventRepository } from "./event.repository";

const createEventsIntoDB = async(payload: IEvent, organizer_id: number) => {

    const {total_seats} = payload;
    let available_seats = total_seats;

    const event = await eventRepository.createEventQuery(payload, available_seats as number, organizer_id);

    return event;
}

const getEventsFromDB = async(query: IQuery) => {
    const result = await eventRepository.getEventQuery(query);

    return result;
}

const getSingleEventsFromDB = async(id: string) => {
    const result = await eventRepository.getSingleEventQuery(id);

    return result;
}

const updateEventOnDB = async(id: string, payload: Partial<IEvent>) => {
    const event = await eventService.getSingleEventsFromDB(id as string);

    const {total_seats} = payload;
    
    if(total_seats){
      let sold = event.rows[0].total_seats - event.rows[0].available_seats;

      event.rows[0].available_seats = total_seats - sold;
    }
    
    const result = await eventRepository.updateEventQuery(id, event.rows[0].available_seats as number, payload);

    return result;
}

const getBookingsFromDB = async() => {
    const result = await eventRepository.getBookingsQuery();

    return result;
}

const deleteEventFromDB = async(id: string) => {
    const result = await eventRepository.deleteEventQuery(id);

    return result;
}

export const eventService = {
    createEventsIntoDB,
    getEventsFromDB,
    getSingleEventsFromDB,
    updateEventOnDB,
    getBookingsFromDB,
    deleteEventFromDB,
}