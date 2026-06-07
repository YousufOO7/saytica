'use client';

import { useState } from 'react';

interface NavbarProps {
  role: 'annotator' | 'client';
  onRoleChange: (role: 'annotator' | 'client') => void;
  activeTab: 'leaderboard' | 'tasks';
  onTabChange: (tab: 'leaderboard' | 'tasks') => void;
}

export default function Navbar({ role, onRoleChange, activeTab, onTabChange }: NavbarProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="border-b bg-white dark:bg-zinc-900 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
        {/* Top Section */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          {/* Logo and Title */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-blue-600 rounded-xl flex items-center justify-center text-white font-bold text-xl flex-shrink-0">
                S
              </div>
              <div>
                <h1 className="text-xl sm:text-2xl font-semibold tracking-tight">
                  Saytica Eval Console
                </h1>
                <p className="text-xs sm:text-sm text-zinc-500 hidden sm:block">
                  Model Evaluation & Annotation Platform
                </p>
              </div>
            </div>
            
            {/* Mobile menu button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="sm:hidden p-2 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
              aria-label="Toggle menu"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                {isMobileMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>

          {/* Desktop Controls */}
          <div className="hidden sm:flex sm:items-center sm:gap-6">
            {/* Role Toggle */}
            <div className="flex items-center bg-zinc-100 dark:bg-zinc-800 rounded-full p-1">
              <button
                onClick={() => onRoleChange('annotator')}
                className={`px-4 py-1.5 text-sm font-medium rounded-full transition-all ${
                  role === 'annotator'
                    ? 'bg-white dark:bg-zinc-700 shadow-sm'
                    : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100'
                }`}
              >
                Annotator
              </button>
              <button
                onClick={() => onRoleChange('client')}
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

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="sm:hidden mt-4 pt-4 border-t dark:border-zinc-800">
            {/* Mobile Role Toggle */}
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
                Select Role:
              </span>
              <div className="flex items-center bg-zinc-100 dark:bg-zinc-800 rounded-full p-1">
                <button
                  onClick={() => {
                    onRoleChange('annotator');
                    setIsMobileMenuOpen(false);
                  }}
                  className={`px-3 py-1.5 text-sm font-medium rounded-full transition-all ${
                    role === 'annotator'
                      ? 'bg-white dark:bg-zinc-700 shadow-sm'
                      : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100'
                  }`}
                >
                  Annotator
                </button>
                <button
                  onClick={() => {
                    onRoleChange('client');
                    setIsMobileMenuOpen(false);
                  }}
                  className={`px-3 py-1.5 text-sm font-medium rounded-full transition-all ${
                    role === 'client'
                      ? 'bg-white dark:bg-zinc-700 shadow-sm'
                      : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100'
                  }`}
                >
                  Client
                </button>
              </div>
            </div>
            <div className="text-xs text-zinc-500 text-center">
              Demo • Data updates in-memory
            </div>
          </div>
        )}

        {/* Mobile Description */}
        <p className="text-xs text-zinc-500 mt-2 sm:hidden">
          Model Evaluation & Annotation Platform
        </p>
      </div>

      {/* Tabs */}
      <div className="border-t dark:border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex gap-4 sm:gap-8 text-sm overflow-x-auto">
            <button
              onClick={() => onTabChange('leaderboard')}
              className={`py-3 sm:py-4 border-b-2 font-medium transition-colors whitespace-nowrap ${
                activeTab === 'leaderboard'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent hover:text-zinc-900 dark:hover:text-white'
              }`}
            >
              Model Leaderboard
            </button>
            <button
              onClick={() => onTabChange('tasks')}
              className={`py-3 sm:py-4 border-b-2 font-medium transition-colors whitespace-nowrap ${
                activeTab === 'tasks'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent hover:text-zinc-900 dark:hover:text-white'
              }`}
            >
              Task Board
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}