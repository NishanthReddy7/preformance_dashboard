// components/controls/FilterPanel.tsx
'use client';
import { useData } from "../providers/DataProvider";

export function FilterPanel() {
    const { filters, setFilters, allCategories } = useData();

    const toggleCategory = (cat: string) => {
        setFilters(prev => {
            const newCats = new Set(prev.categories);
            if (newCats.has(cat)) newCats.delete(cat);
            else newCats.add(cat);
            return { ...prev, categories: newCats };
        });
    };

    return (
        <div className="flex gap-4 p-4 bg-zinc-50 dark:bg-zinc-900 rounded-lg mb-4 items-center flex-wrap">
            <span className="font-semibold text-sm">Time Range:</span>
            <select 
                className="p-1 rounded border dark:bg-black dark:border-zinc-700"
                value={filters.timeRange}
                onChange={(e) => setFilters(prev => ({ ...prev, timeRange: e.target.value as any }))}
            >
                <option value="all">All Time</option>
                <option value="1m">Last 1 Minute</option>
                <option value="5m">Last 5 Minutes</option>
                <option value="1h">Last Hour</option>
            </select>

            <span className="font-semibold text-sm ml-4">Categories:</span>
            <div className="flex gap-2">
                {allCategories.map(cat => (
                    <button
                        key={cat}
                        onClick={() => toggleCategory(cat)}
                        className={`px-2 py-1 text-xs rounded-full border ${
                            filters.categories.size === 0 || filters.categories.has(cat)
                                ? 'bg-blue-500 text-white border-blue-600'
                                : 'bg-zinc-200 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 border-transparent'
                        }`}
                    >
                        {cat}
                    </button>
                ))}
            </div>
        </div>
    );
}