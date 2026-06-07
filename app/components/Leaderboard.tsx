/* eslint-disable prefer-const */
/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import { useState, useEffect } from 'react';
import { Model } from '@/lib/data';

type SortField = 'accuracy' | 'latencyMs' | 'costPer1k';
type SortDirection = 'asc' | 'desc';

export default function Leaderboard() {
  const [models, setModels] = useState<Model[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortField, setSortField] = useState<SortField>('accuracy');
  const [sortDirection, setSortDirection] = useState<SortDirection>('desc');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/models')
      .then(res => res.json())
      .then(data => {
        setModels(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection(field === 'accuracy' ? 'desc' : 'asc');
    }
  };

  const filteredAndSorted = [...models]
    .filter(model => 
      model.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      model.provider.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => {
      let valA: any = a[sortField];
      let valB: any = b[sortField];

      // Handle nulls
      if (valA === null) return sortDirection === 'asc' ? 1 : -1;
      if (valB === null) return sortDirection === 'asc' ? -1 : 1;

      if (valA < valB) return sortDirection === 'asc' ? -1 : 1;
      if (valA > valB) return sortDirection === 'asc' ? 1 : -1;
      return 0;
    });

  const formatValue = (value: number | null, field: string) => {
    if (value === null) return '—';
    if (field === 'accuracy') return (value * 100).toFixed(1) + '%';
    if (field === 'costPer1k') return '$' + value.toFixed(2);
    return value;
  };

  const getDateDisplay = (dateStr: string | null) => {
    if (!dateStr) return '—';
    try {
      return new Date(dateStr).toLocaleDateString('en-US', { 
        year: 'numeric', month: 'short', day: 'numeric' 
      });
    } catch {
      return dateStr;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-semibold tracking-tight">Model Leaderboard</h2>
          <p className="text-zinc-500 mt-1">Compare AI models across quality, speed and cost</p>
        </div>
        
        <div className="relative w-80">
          <input
            type="text"
            placeholder="Search models or providers..."
            className="w-full pl-10 pr-4 py-3 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl focus:outline-none focus:border-blue-500"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-zinc-400 absolute left-4 top-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
      </div>

      <div className="bg-white dark:bg-zinc-900 rounded-3xl shadow-sm border border-zinc-100 dark:border-zinc-800 overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-zinc-100 dark:border-zinc-800">
              <th className="px-8 py-5 text-left text-sm font-semibold text-zinc-500">Model</th>
              <th className="px-8 py-5 text-left text-sm font-semibold text-zinc-500">Provider</th>
              <th 
                className="px-8 py-5 text-left text-sm font-semibold text-zinc-500 table-header"
                onClick={() => handleSort('accuracy')}
              >
                Accuracy {sortField === 'accuracy' && (sortDirection === 'desc' ? '↓' : '↑')}
              </th>
              <th 
                className="px-8 py-5 text-left text-sm font-semibold text-zinc-500 table-header"
                onClick={() => handleSort('latencyMs')}
              >
                Latency (ms) {sortField === 'latencyMs' && (sortDirection === 'desc' ? '↓' : '↑')}
              </th>
              <th 
                className="px-8 py-5 text-left text-sm font-semibold text-zinc-500 table-header"
                onClick={() => handleSort('costPer1k')}
              >
                Cost /1k {sortField === 'costPer1k' && (sortDirection === 'desc' ? '↓' : '↑')}
              </th>
              <th className="px-8 py-5 text-left text-sm font-semibold text-zinc-500">Evaluated</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
            {loading ? (
              <tr><td colSpan={6} className="px-8 py-12 text-center text-zinc-500">Loading models...</td></tr>
            ) : filteredAndSorted.length === 0 ? (
              <tr><td colSpan={6} className="px-8 py-12 text-center text-zinc-500">No models found</td></tr>
            ) : (
              filteredAndSorted.map((model, idx) => (
                <tr key={model.id} className="hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors">
                  <td className="px-8 py-5 font-medium">{model.name}</td>
                  <td className="px-8 py-5 text-zinc-600 dark:text-zinc-400">{model.provider}</td>
                  <td className="px-8 py-5 font-mono text-sm">
                    {formatValue(model.accuracy, 'accuracy')}
                  </td>
                  <td className="px-8 py-5 font-mono text-sm">
                    {model.latencyMs.toLocaleString()}ms
                  </td>
                  <td className="px-8 py-5 font-mono text-sm">
                    {formatValue(model.costPer1k, 'costPer1k')}
                  </td>
                  <td className="px-8 py-5 text-sm text-zinc-500">
                    {getDateDisplay(model.evaluatedAt)}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="text-xs text-zinc-500 flex gap-6 justify-center">
        <div>↓ Higher accuracy is better</div>
        <div>↓ Lower latency & cost is better</div>
        <div>Null values shown as —</div>
      </div>
    </div>
  );
}
