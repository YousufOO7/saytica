'use client';

import { useState } from 'react';
import Leaderboard from './components/Leaderboard';
import TaskBoard from './components/TaskBoard';

export default function Home() {
  const [activeTab, setActiveTab] = useState<'leaderboard' | 'tasks'>('leaderboard');
  const [role, setRole] = useState<'annotator' | 'client'>('annotator');

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
      {/* Header */}
      <header className="border-b bg-white dark:bg-zinc-900 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-blue-600 rounded-xl flex items-center justify-center text-white font-bold text-xl">S</div>
            <div>
              <h1 className="text-2xl font-semibold tracking-tight">Saytica Eval Console</h1>
              <p className="text-sm text-zinc-500">Model Evaluation & Annotation Platform</p>
            </div>
          </div>
          
          <div className="flex items-center gap-6">
            {/* Role Toggle */}
            <div className="flex items-center bg-zinc-100 dark:bg-zinc-800 rounded-full p-1">
              <button
                onClick={() => setRole('annotator')}
                className={`px-4 py-1.5 text-sm font-medium rounded-full transition-all ${
                  role === 'annotator' 
                    ? 'bg-white dark:bg-zinc-700 shadow-sm' 
                    : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100'
                }`}
              >
                Annotator
              </button>
              <button
                onClick={() => setRole('client')}
                className={`px-4 py-1.5 text-sm font-medium rounded-full transition-all ${
                  role === 'client' 
                    ? 'bg-white dark:bg-zinc-700 shadow-sm' 
                    : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100'
                }`}
              >
                Client
              </button>
            </div>

            <div className="text-xs text-zinc-500">Demo • Data updates in-memory</div>
          </div>
        </div>

        {/* Tabs */}
        <div className="max-w-7xl mx-auto px-6 border-t">
          <div className="flex gap-8 text-sm">
            <button
              onClick={() => setActiveTab('leaderboard')}
              className={`py-4 border-b-2 font-medium transition-colors ${
                activeTab === 'leaderboard' 
                  ? 'border-blue-600 text-blue-600' 
                  : 'border-transparent hover:text-zinc-900 dark:hover:text-white'
              }`}
            >
              Model Leaderboard
            </button>
            <button
              onClick={() => setActiveTab('tasks')}
              className={`py-4 border-b-2 font-medium transition-colors ${
                activeTab === 'tasks' 
                  ? 'border-blue-600 text-blue-600' 
                  : 'border-transparent hover:text-zinc-900 dark:hover:text-white'
              }`}
            >
              Task Board
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        {activeTab === 'leaderboard' && <Leaderboard />}
        {activeTab === 'tasks' && <TaskBoard role={role} />}
      </main>

      {/* Footer */}
      <footer className="border-t bg-white dark:bg-zinc-900 py-6 mt-auto">
        <div className="max-w-7xl mx-auto px-6 text-center text-sm text-zinc-500">
          Saytica Eval Console • Built for recruitment task • Clean data handling with sorting, null values & status updates
        </div>
      </footer>
    </div>
  );
}
