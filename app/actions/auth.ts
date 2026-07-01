'use server';

import { redirect } from 'next/navigation';
import { LoginFormSchema, RegisterFormSchema, FormState } from '@/app/lib/definitions';
import { setSessionCookie, deleteSessionCookie } from '@/app/lib/session';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

export async function login(state: FormState, formData: FormData): Promise<FormState> {
    const validatedFields = LoginFormSchema.safeParse({
        email: formData.get('email'),
        password: formData.get('password'),
    });

    if (!validatedFields.success) {
        return { errors: validatedFields.error.flatten().fieldErrors };
    }

    try {
        const res = await fetch(`${API_URL}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(validatedFields.data),
        });

        const result = await res.json();

        if (!res.ok || !result.success) {
            return { message: result.message || 'Credenciales inválidas' };
        }

        await setSessionCookie(result.data.token);
    } catch {
        return { message: 'No se pudo conectar con el servidor' };
    }

    redirect('/');
}

export async function registerUser(state: FormState, formData: FormData): Promise<FormState> {
    const validatedFields = RegisterFormSchema.safeParse({
        name: formData.get('name'),
        email: formData.get('email'),
        password: formData.get('password'),
        confirmPassword: formData.get('confirmPassword'),
    });

    if (!validatedFields.success) {
        return { errors: validatedFields.error.flatten().fieldErrors };
    }

    try {
        const { name, email, password } = validatedFields.data;
        const res = await fetch(`${API_URL}/auth/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, email, password }),
        });

        const result = await res.json();

        if (!res.ok || !result.success) {
            return { message: result.message || 'No se pudo registrar el usuario' };
        }

        await setSessionCookie(result.data.token);
    } catch {
        return { message: 'No se pudo conectar con el servidor' };
    }

    redirect('/');
}

export async function logout() {
    await deleteSessionCookie();
    redirect('/');
}
