'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { logout } from '@/app/actions/auth';
import { Package, Tags, Store, LogOut, LayoutDashboard } from 'lucide-react';

const links = [
    { href: '/admin', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
    { href: '/admin/categories', label: 'Categorías', icon: <Tags size={20} /> },
];

export default function AdminSidebar() {
    const pathname = usePathname();

    return (
        <aside className="w-20 lg:w-64 bg-white rounded-3xl p-3 lg:p-6 flex flex-col gap-2 h-fit lg:min-h-[calc(100vh-3rem)] lg:sticky lg:top-6 shadow-sm border border-gray-50">
            <div className="flex items-center justify-center lg:justify-start gap-3 px-2 py-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-emerald-600 flex items-center justify-center text-white">
                    <Package size={24} />
                </div>
                <span className="hidden lg:inline font-bold text-xl text-gray-900 tracking-tight">Quixotic</span>
            </div>

            <div className="flex flex-col gap-2">
                {links.map((link) => {
                    const isActive = pathname === link.href;
                    return (
                        <Link
                            key={link.href}
                            href={link.href}
                            className={`flex items-center justify-center lg:justify-start gap-3 px-3 py-3 rounded-2xl transition-all font-medium ${
                                isActive
                                    ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/20'
                                    : 'text-gray-500 hover:bg-emerald-50 hover:text-emerald-700'
                            }`}
                        >
                            <span>{link.icon}</span>
                            <span className="hidden lg:inline text-sm">{link.label}</span>
                        </Link>
                    );
                })}

                <Link
                    href="/"
                    className="flex items-center justify-center lg:justify-start gap-3 px-3 py-3 rounded-2xl text-gray-500 hover:bg-emerald-50 hover:text-emerald-700 transition-all font-medium mt-4"
                >
                    <Store size={20} />
                    <span className="hidden lg:inline text-sm">Ver tienda</span>
                </Link>
            </div>

            <form action={logout} className="mt-auto pt-4 border-t border-gray-100">
                <button
                    type="submit"
                    className="w-full flex items-center justify-center lg:justify-start gap-3 px-3 py-3 rounded-2xl text-gray-400 hover:bg-red-50 hover:text-red-600 transition-all font-medium"
                >
                    <LogOut size={20} />
                    <span className="hidden lg:inline text-sm">Cerrar sesión</span>
                </button>
            </form>
        </aside>
    );
}
