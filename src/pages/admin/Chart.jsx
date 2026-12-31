import { useMemo, useState } from 'react';
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { useLanguage } from '../../i18n/useLanguage.js';

const MODES = ['monthly', 'daily'];

const Chart = ({ posts = [], products = [] }) => {
    const { t, locale } = useLanguage();
    const [mode, setMode] = useState('monthly');

    const rows = useMemo(() => {
        const length = mode === 'monthly' ? 7 : 10; // "2026-02" atau "2026-02-01"
        const byDate = new Map();
        const count = (items, field) => items.forEach(({ createdAt }) => {
            const key = createdAt.slice(0, length);
            if (!byDate.has(key)) byDate.set(key, { key, products: 0, posts: 0 });
            byDate.get(key)[field] += 1;
        });
        count(products, 'products');
        count(posts, 'posts');
        return [...byDate.values()].sort((a, b) => a.key.localeCompare(b.key));
    }, [posts, products, mode]);

    const label = (key) => new Date(key).toLocaleDateString(locale, {
        timeZone: 'UTC',
        month: 'short',
        ...(mode === 'monthly' ? { year: 'numeric' } : { day: 'numeric', year: '2-digit' }),
    });

    if (rows.length === 0) return null;

    return (
        <section className="mt-12">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <h2 className="t-sm">{t('admin.chartTitle')}</h2>
                <div role="group" className="flex border-2 border-ink">
                    {MODES.map((m) => (
                        <button key={m} type="button" aria-pressed={mode === m} onClick={() => setMode(m)} className={`px-4 py-1.5 font-semibold ${mode === m ? 'bg-ink text-white' : 'hover:bg-ash'}`}>
                            {t(`admin.${m}`)}
                        </button>
                    ))}
                </div>
            </div>
            <div className="h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={rows} margin={{ top: 8, right: 8, left: -24, bottom: 0 }} barGap={2}>
                        <CartesianGrid stroke="#d4d4d4" vertical={false} />
                        <XAxis dataKey="key" tickFormatter={label} tick={{ fill: '#5f5f5f', fontSize: 14 }} tickLine={false} axisLine={{ stroke: '#5f5f5f' }} />
                        <YAxis allowDecimals={false} tick={{ fill: '#5f5f5f', fontSize: 14 }} tickLine={false} axisLine={false} />
                        <Tooltip labelFormatter={label} cursor={{ fill: '#f0f0f0' }} contentStyle={{ borderRadius: 0, border: '2px solid #000' }} itemStyle={{ color: '#000' }} />
                        <Legend iconType="square" formatter={(text) => <span className="text-ink">{text}</span>} />
                        <Bar dataKey="products" name={t('admin.countProducts')} fill="#000" maxBarSize={56} isAnimationActive={false} />
                        <Bar dataKey="posts" name={t('admin.countPosts')} fill="#9b9b9b" maxBarSize={56} isAnimationActive={false} />
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </section>
    );
};

export default Chart;
