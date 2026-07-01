import { Category } from './category';

export interface Product {
    id: number;
    nombre: string;
    precio: number;
    descripcion: string;
    categoryId?: number | null;
    imageUrl?: string | null;
    Category?: Category | null;
    createdAt?: string;
    updatedAt?: string;
}

export interface ApiResponse<T> {
    success: boolean;
    message: string;
    data: T;
}