import Link from 'next/link';
import { getOptionalSession } from '@/app/lib/dal';
import { logout } from '@/app/actions/auth';
import { Package, User, LogOut, LayoutDashboard, ShoppingBag } from 'lucide-react';

export default async function Navbar() {
    const session = await getOptionalSession();

    return (
        <nav className="bg-white border-b border-gray-100 shadow-sm sticky top-0 z-40">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-20 items-center">
                    <Link href="/" className="flex items-center gap-2 group">
                        <div className="w-10 h-10 rounded-full bg-emerald-600 flex items-center justify-center text-white shadow-md shadow-emerald-600/20 group-hover:scale-105 transition-transform">
                            <Package size={24} />
                        </div>
                        <span className="font-bold text-xl text-gray-900 tracking-tight">Quixotic</span>
                    </Link>
                    
                    <div className="flex gap-4 items-center">
                        <Link href="/" className="flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-emerald-600 transition-colors px-3 py-2 rounded-xl hover:bg-emerald-50">
                            <ShoppingBag size={18} />
                            <span className="hidden sm:inline">Productos</span>
                        </Link>
                        
                        {session?.role === 'ADMIN' && (
                            <Link href="/admin" className="flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-emerald-600 transition-colors px-3 py-2 rounded-xl hover:bg-emerald-50">
                                <LayoutDashboard size={18} />
                                <span className="hidden sm:inline">Admin</span>
                            </Link>
                        )}

                        <div className="h-6 w-px bg-gray-200 mx-2 hidden sm:block"></div>
                        
                        {session ? (
                            <div className="flex items-center gap-4">
                                <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-gray-50 rounded-full border border-gray-100">
                                    <User size={16} className="text-gray-400" />
                                    <span className="text-xs font-medium text-gray-600">{session.email}</span>
                                </div>
                                <form action={logout}>
                                    <button
                                        type="submit"
                                        className="flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-red-600 transition-colors px-3 py-2 rounded-xl hover:bg-red-50"
                                    >
                                        <LogOut size={18} />
                                        <span className="hidden sm:inline">Salir</span>
                                    </button>
                                </form>
                            </div>
                        ) : (
                            <div className="flex items-center gap-2">
                                <Link href="/login" className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors px-4 py-2 rounded-xl hover:bg-gray-50">
                                    Ingresar
                                </Link>
                                <Link href="/register" className="text-sm font-medium bg-emerald-600 text-white hover:bg-emerald-700 transition-colors px-5 py-2.5 rounded-xl shadow-md shadow-emerald-600/20">
                                    Crear cuenta
                                </Link>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
}
