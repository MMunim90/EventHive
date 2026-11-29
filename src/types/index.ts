
export type Role = "organizer" | "attendee";

export const USER_ROLE = {
    organizer: "organizer",
    attendee: "attendee",
} as const;

export type TResponse <T> = {
    statusCode: number;
    success: boolean;
    message: string;
    data?: T;
    error?: any;
}