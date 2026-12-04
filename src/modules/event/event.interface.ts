export interface IEvent {
    title: string;
    description: string;
    category: string;
    date: Date;
    location: string;
    total_seats: number;
    price: number;
}

export interface IQuery {
    search?: string;
}