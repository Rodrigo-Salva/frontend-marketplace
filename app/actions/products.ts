'use server';

import { revalidatePath } from 'next/cache';
import { verifySession } from '@/app/lib/dal';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

function assertAdmin(role: string) {
    if (role !== 'ADMIN') {
        throw new Error('No tienes permisos para realizar esta acción');
    }
}

export async function createProductAction(formData: FormData) {
    const session = await verifySession();
    assertAdmin(session.role);

    const res = await fetch(`${API_URL}/products`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${session.token}` },
        body: formData,
    });

    const result = await res.json();
    revalidatePath('/admin');
    revalidatePath('/');
    return result;
}

export async function updateProductAction(id: number, formData: FormData) {
    const session = await verifySession();
    assertAdmin(session.role);

    const res = await fetch(`${API_URL}/products/${id}`, {
        method: 'PUT',
        headers: { Authorization: `Bearer ${session.token}` },
        body: formData,
    });

    const result = await res.json();
    revalidatePath('/admin');
    revalidatePath('/');
    return result;
}

export async function deleteProductAction(id: number) {
    const session = await verifySession();
    assertAdmin(session.role);

    const res = await fetch(`${API_URL}/products/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${session.token}` },
    });

    const result = await res.json();
    revalidatePath('/admin');
    revalidatePath('/');
    return result;
}
