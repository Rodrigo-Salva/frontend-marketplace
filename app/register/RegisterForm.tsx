'use client';

import Link from 'next/link';
import { useActionState } from 'react';
import { registerUser } from '@/app/actions/auth';
import { Mail, Lock, User, UserPlus } from 'lucide-react';

export default function RegisterForm() {
    const [state, action, pending] = useActionState(registerUser, undefined);

    return (
        <div className="flex flex-col items-center justify-center min-h-[calc(100vh-100px)] p-4 w-full">
            <div className="bg-white border border-gray-100 rounded-3xl shadow-xl shadow-gray-200/50 w-full max-w-md p-8 transform transition-all">
                <div className="flex flex-col items-center mb-8">
                    <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mb-4">
                        <UserPlus size={32} />
                    </div>
                    <h1 className="text-3xl font-bold text-gray-900 tracking-tight text-center">Crear cuenta</h1>
                    <p className="text-gray-500 text-sm mt-2 text-center">Únete a nuestra plataforma hoy</p>
                </div>

                <form action={action} className="space-y-4">
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Nombre completo</label>
                        <div className="flex items-center w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-2xl focus-within:ring-2 focus-within:ring-emerald-500 focus-within:bg-white transition-all overflow-hidden">
                            <User size={18} className="text-gray-400 mr-3 flex-shrink-0" />
                            <input
                                type="text"
                                name="name"
                                required
                                placeholder="Tu nombre"
                                className="flex-1 w-full bg-transparent border-none outline-none text-gray-900 text-sm font-medium p-0"
                            />
                        </div>
                        {state?.errors?.name && (
                            <p className="text-sm text-red-600 mt-2 bg-red-50 p-2 rounded-xl">{state.errors.name[0]}</p>
                        )}
                    </div>

                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Correo electrónico</label>
                        <div className="flex items-center w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-2xl focus-within:ring-2 focus-within:ring-emerald-500 focus-within:bg-white transition-all overflow-hidden">
                            <Mail size={18} className="text-gray-400 mr-3 flex-shrink-0" />
                            <input
                                type="email"
                                name="email"
                                required
                                placeholder="tu@email.com"
                                className="flex-1 w-full bg-transparent border-none outline-none text-gray-900 text-sm font-medium p-0"
                            />
                        </div>
                        {state?.errors?.email && (
                            <p className="text-sm text-red-600 mt-2 bg-red-50 p-2 rounded-xl">{state.errors.email[0]}</p>
                        )}
                    </div>

                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Contraseña</label>
                        <div className="flex items-center w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-2xl focus-within:ring-2 focus-within:ring-emerald-500 focus-within:bg-white transition-all overflow-hidden">
                            <Lock size={18} className="text-gray-400 mr-3 flex-shrink-0" />
                            <input
                                type="password"
                                name="password"
                                required
                                placeholder="••••••••"
                                className="flex-1 w-full bg-transparent border-none outline-none text-gray-900 text-sm font-medium p-0"
                            />
                        </div>
                        {state?.errors?.password && (
                            <p className="text-sm text-red-600 mt-2 bg-red-50 p-2 rounded-xl">{state.errors.password[0]}</p>
                        )}
                    </div>

                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Confirmar contraseña</label>
                        <div className="flex items-center w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-2xl focus-within:ring-2 focus-within:ring-emerald-500 focus-within:bg-white transition-all overflow-hidden">
                            <Lock size={18} className="text-gray-400 mr-3 flex-shrink-0" />
                            <input
                                type="password"
                                name="confirmPassword"
                                required
                                placeholder="••••••••"
                                className="flex-1 w-full bg-transparent border-none outline-none text-gray-900 text-sm font-medium p-0"
                            />
                        </div>
                        {state?.errors?.confirmPassword && (
                            <p className="text-sm text-red-600 mt-2 bg-red-50 p-2 rounded-xl">{state.errors.confirmPassword[0]}</p>
                        )}
                    </div>

                    {state?.message && <p className="text-sm text-red-600 bg-red-50 p-3 rounded-xl text-center font-medium">{state.message}</p>}

                    <div className="pt-4">
                        <button
                            type="submit"
                            disabled={pending}
                            className="w-full bg-emerald-600 text-white py-3.5 rounded-2xl font-bold hover:bg-emerald-700 transition-colors shadow-lg shadow-emerald-600/20 disabled:opacity-50 flex justify-center items-center gap-2"
                        >
                            {pending ? (
                                <>
                                   <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                   Creando cuenta...
                                </>
                            ) : (
                                'Registrarme'
                            )}
                        </button>
                    </div>
                </form>

                <p className="text-sm text-gray-500 mt-8 text-center">
                    ¿Ya tienes cuenta?{' '}
                    <Link href="/login" className="text-emerald-600 font-bold hover:text-emerald-700 hover:underline">
                        Inicia sesión aquí
                    </Link>
                </p>
            </div>
        </div>
    );
}
