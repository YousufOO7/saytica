/* eslint-disable prefer-const */
/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import { useState, useEffect } from 'react';
import { Model } from '@/lib/data';
import Table from '../shared/Table';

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

  // Table headers
  const headers = [
    'Model',
    'Provider',
    `Accuracy ${sortField === 'accuracy' ? (sortDirection === 'desc' ? '↓' : '↑') : ''}`,
    `Latency (ms) ${sortField === 'latencyMs' ? (sortDirection === 'desc' ? '↓' : '↑') : ''}`,
    `Cost /1k ${sortField === 'costPer1k' ? (sortDirection === 'desc' ? '↓' : '↑') : ''}`,
    'Evaluated'
  ];

  // Render row function
  const renderRow = (model: Model, ) => {
    // Sort handlers for each column
    const getSortHandler = (field: SortField) => {
      return () => handleSort(field);
    };

    return (
      <>
        <td 
          className="px-6 py-4 whitespace-nowrap text-sm font-medium cursor-pointer hover:text-blue-600"
          onClick={getSortHandler('accuracy')}
        >
          {model.name}
        </td>
        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 dark:text-gray-400">
          {model.provider}
        </td>
        <td 
          className="px-6 py-4 whitespace-nowrap text-sm font-mono cursor-pointer hover:text-blue-600"
          onClick={getSortHandler('accuracy')}
        >
          {formatValue(model.accuracy, 'accuracy')}
        </td>
        <td 
          className="px-6 py-4 whitespace-nowrap text-sm font-mono cursor-pointer hover:text-blue-600"
          onClick={getSortHandler('latencyMs')}
        >
          {model.latencyMs.toLocaleString()}ms
        </td>
        <td 
          className="px-6 py-4 whitespace-nowrap text-sm font-mono cursor-pointer hover:text-blue-600"
          onClick={getSortHandler('costPer1k')}
        >
          {formatValue(model.costPer1k, 'costPer1k')}
        </td>
        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
          {getDateDisplay(model.evaluatedAt)}
        </td>
      </>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header Section */}
      <div className="flex justify-between items-end flex-wrap gap-4">
        <div>
          <h2 className="text-3xl font-semibold tracking-tight">Model Leaderboard</h2>
          <p className="text-zinc-500 mt-1">Compare AI models across quality, speed and cost</p>
        </div>
        
        <div className="relative w-full sm:w-80">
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

      {/* Reusable Table Component */}
      <div className="overflow-x-auto border rounded-lg">
        <Table
        headers={headers}
        data={filteredAndSorted}
        renderRow={renderRow}
        isLoading={loading}
        onRowClick={(model) => console.log('Clicked model:', model)}
      />
      </div>

      {/* Scroll indicator for mobile */}
      <div className="text-center text-xs text-zinc-400 sm:hidden">
        ← Scroll horizontally to see more →
      </div>

      {/* Footer Info */}
      <div className="text-xs text-zinc-500 flex gap-6 justify-center flex-wrap">
        <div>↓ Higher accuracy is better</div>
        <div>↓ Lower latency & cost is better</div>
        <div>Null values shown as —</div>
      </div>
    </div>
  );
}