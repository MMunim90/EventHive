export interface IUser {
    name: string;
    email: string;
    password: string;
    role ?: string;
}

export interface IAuth {
    email: string;
    password: string;
}