'use client';

import { useState } from 'react';
import Leaderboard from './components/Leaderboard';
import TaskBoard from './components/TaskBoard';
import Navbar from './shared/Navbar';
import Footer from './shared/Footer';

export default function Home() {
  const [activeTab, setActiveTab] = useState<'leaderboard' | 'tasks'>('leaderboard');
  const [role, setRole] = useState<'annotator' | 'client'>('annotator');

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 flex flex-col">
      <Navbar 
        role={role}
        onRoleChange={setRole}
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {activeTab === 'leaderboard' && <Leaderboard />}
        {activeTab === 'tasks' && <TaskBoard role={role} />}
      </main>

      <Footer />
    </div>
  );
}