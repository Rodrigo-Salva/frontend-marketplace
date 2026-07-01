import AdminSidebar from '@/components/AdminSidebar';
import { Search, Bell } from 'lucide-react';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="min-h-screen bg-[#f4f6f8] p-4 lg:p-6 font-sans">
            <div className="max-w-[1400px] mx-auto flex gap-6 lg:gap-8">
                <AdminSidebar />
                <div className="flex-1 min-w-0 flex flex-col gap-6">
                    {/* Top Navigation */}
                    <header className="flex items-center justify-between bg-white rounded-full px-6 py-3 shadow-sm border border-gray-50">
                        <nav className="hidden md:flex items-center gap-6">
                            <a href="#" className="text-gray-900 font-medium text-sm">Dashboard</a>
                            <a href="#" className="text-gray-500 hover:text-gray-900 font-medium text-sm transition-colors">Reports</a>
                            <a href="#" className="text-gray-500 hover:text-gray-900 font-medium text-sm transition-colors">Documents</a>
                            <a href="#" className="text-gray-500 hover:text-gray-900 font-medium text-sm transition-colors">History</a>
                            <a href="#" className="text-gray-500 hover:text-gray-900 font-medium text-sm transition-colors">Contacts</a>
                        </nav>
                        <div className="flex items-center gap-4 ml-auto">
                            <button className="p-2 text-gray-400 hover:bg-gray-50 hover:text-gray-600 rounded-full transition-colors">
                                <Search size={20} />
                            </button>
                            <button className="p-2 text-gray-400 hover:bg-gray-50 hover:text-gray-600 rounded-full transition-colors">
                                <Bell size={20} />
                            </button>
                            <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700 font-bold overflow-hidden border border-gray-200">
                                {/* Placeholder user image */}
                                S
                            </div>
                        </div>
                    </header>

                    {/* Main Content */}
                    <main className="flex-1">
                        {children}
                    </main>
                </div>
            </div>
        </div>
    );
}
