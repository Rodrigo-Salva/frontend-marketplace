'use client';

import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip, CartesianGrid } from 'recharts';
import { CategoryStat } from '@/types/stats';

export default function CategoryBarChart({ data }: { data: CategoryStat[] }) {
    if (data.length === 0) {
        return (
            <div className="h-64 flex items-center justify-center text-sm text-gray-400">
                Sin datos suficientes para graficar
            </div>
        );
    }

    return (
        <ResponsiveContainer width="100%" height={260}>
            <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                <XAxis dataKey="nombre" tick={{ fontSize: 12, fill: '#6b7280' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 12, fill: '#6b7280' }} axisLine={false} tickLine={false} allowDecimals={false} />
                <Tooltip
                    cursor={{ fill: '#ecfdf5' }}
                    contentStyle={{ borderRadius: 8, border: '1px solid #d1fae5', fontSize: 12 }}
                />
                <Bar dataKey="productCount" name="Productos" fill="#059669" radius={[6, 6, 0, 0]} maxBarSize={48} />
            </BarChart>
        </ResponsiveContainer>
    );
}
