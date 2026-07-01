export type Role = 'CUSTOMER' | 'ADMIN';

export interface SessionUser {
    id: number;
    name?: string;
    email: string;
    role: Role;
}
