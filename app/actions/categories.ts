'use server';

import { revalidatePath } from 'next/cache';
import { verifySession } from '@/app/lib/dal';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

function assertAdmin(role: string) {
    if (role !== 'ADMIN') {
        throw new Error('No tienes permisos para realizar esta acción');
    }
}

export async function createCategoryAction(nombre: string) {
    const session = await verifySession();
    assertAdmin(session.role);

    const res = await fetch(`${API_URL}/categories`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${session.token}`,
        },
        body: JSON.stringify({ nombre }),
    });

    const result = await res.json();
    revalidatePath('/admin/categories');
    revalidatePath('/');
    return result;
}

export async function updateCategoryAction(id: number, nombre: string) {
    const session = await verifySession();
    assertAdmin(session.role);

    const res = await fetch(`${API_URL}/categories/${id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${session.token}`,
        },
        body: JSON.stringify({ nombre }),
    });

    const result = await res.json();
    revalidatePath('/admin/categories');
    revalidatePath('/');
    return result;
}

export async function deleteCategoryAction(id: number) {
    const session = await verifySession();
    assertAdmin(session.role);

    const res = await fetch(`${API_URL}/categories/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${session.token}` },
    });

    const result = await res.json();
    revalidatePath('/admin/categories');
    revalidatePath('/');
    return result;
}
