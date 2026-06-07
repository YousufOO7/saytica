/* eslint-disable react-hooks/immutability */
'use client';

import { useState, useEffect } from 'react';
import { Task } from '@/lib/data';

interface TaskBoardProps {
  role: 'annotator' | 'client';
}

export default function TaskBoard({ role }: TaskBoardProps) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState<string | null>(null);

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const res = await fetch('/api/tasks');
      const data = await res.json();
      setTasks(data);
    } catch (err) {
      console.log(err);
      console.error('Failed to fetch tasks');
    } finally {
      setLoading(false);
    }
  };

  const updateTaskStatus = async (id: string, newStatus: string) => {
    setUpdating(id);
    try {
      const res = await fetch('/api/tasks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, status: newStatus }),
      });
      
      if (res.ok) {
        await fetchTasks(); // Refresh
      }
    } catch (err) {
      console.log(err);
      alert('Failed to update task');
    } finally {
      setUpdating(null);
    }
  };

  const getNextStatus = (current: string) => {
    if (current === 'pending') return 'in_progress';
    if (current === 'in_progress') return 'done';
    return null;
  };

  // Filter for annotator
  const myTasks = tasks.filter(t => t.assignedTo === 'u_annotator');

  // Progress for client
  const totalTasks = tasks.length;
  const statusCounts = {
    pending: tasks.filter(t => t.status === 'pending').length,
    in_progress: tasks.filter(t => t.status === 'in_progress').length,
    done: tasks.filter(t => t.status === 'done').length,
  };

  const completionRate = totalTasks > 0 ? Math.round((statusCounts.done / totalTasks) * 100) : 0;

  if (loading) {
    return <div className="py-20 text-center text-sm sm:text-base">Loading tasks...</div>;
  }

  return (
    <div className="space-y-6 sm:space-y-8">
      <div>
        <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">Task Board</h2>
        <p className="text-sm sm:text-base text-zinc-500 mt-1">Annotation workflow management</p>
      </div>

      {role === 'annotator' ? (
        <div>
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 mb-6">
            <h3 className="text-lg sm:text-xl font-semibold">My Assigned Tasks ({myTasks.length})</h3>
            <div className="text-xs sm:text-sm text-emerald-600">You can advance task status forward</div>
          </div>

          <div className="grid gap-4">
            {myTasks.length === 0 ? (
              <div className="bg-white dark:bg-zinc-900 p-8 sm:p-12 rounded-2xl sm:rounded-3xl text-center text-sm sm:text-base text-zinc-500">
                No tasks assigned to you
              </div>
            ) : (
              myTasks.map(task => {
                const nextStatus = getNextStatus(task.status);
                return (
                  <div key={task.id} className="bg-white dark:bg-zinc-900 p-4 sm:p-6 rounded-2xl sm:rounded-3xl border border-zinc-100 dark:border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4 group">
                    <div className="flex-1">
                      <div className="font-medium text-sm sm:text-base">{task.title}</div>
                      <div className="text-xs sm:text-sm text-zinc-500 mt-1">
                        {task.projectName} • {task.assignedTo}
                      </div>
                    </div>

                    <div className="flex items-center gap-3 sm:gap-4">
                      <div className={`px-3 sm:px-4 py-1 sm:py-1.5 text-xs font-medium rounded-full capitalize whitespace-nowrap
                        ${task.status === 'done' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30' : 
                          task.status === 'in_progress' ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/30' : 
                          'bg-zinc-100 text-zinc-600 dark:bg-zinc-800'}`}>
                        {task.status || 'unknown'}
                      </div>
                      
                      {nextStatus && (
                        <button
                          onClick={() => updateTaskStatus(task.id, nextStatus)}
                          disabled={updating === task.id}
                          className="px-4 sm:px-5 py-1.5 sm:py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-medium rounded-xl sm:rounded-2xl transition disabled:opacity-50 whitespace-nowrap"
                        >
                          {updating === task.id ? 'Updating...' : `Mark as ${nextStatus.replace('_', ' ')}`}
                        </button>
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      ) : (
        // Client View
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6">
          <div className="lg:col-span-5 bg-white dark:bg-zinc-900 rounded-2xl sm:rounded-3xl p-6 sm:p-8 border">
            <div className="flex justify-between items-start">
              <div>
                <div className="text-xs sm:text-sm uppercase tracking-widest text-zinc-500">OVERALL PROGRESS</div>
                <div className="text-4xl sm:text-6xl font-semibold mt-2 sm:mt-3 tabular-nums">{completionRate}<span className="text-3xl sm:text-4xl">%</span></div>
              </div>
              <div className="text-right">
                <div className="text-3xl sm:text-4xl font-mono text-emerald-600">{statusCounts.done}</div>
                <div className="text-xs sm:text-sm text-zinc-500">Completed</div>
              </div>
            </div>
            
            <div className="h-2 bg-zinc-100 dark:bg-zinc-800 rounded-full mt-6 sm:mt-8 overflow-hidden">
              <div className="h-2 bg-emerald-500 rounded-full" style={{width: `${completionRate}%`}}></div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white dark:bg-zinc-900 rounded-2xl sm:rounded-3xl p-6 sm:p-8 border">
            <h3 className="font-semibold mb-4 sm:mb-6 text-base sm:text-lg">Status Breakdown</h3>
            <div className="grid grid-cols-3 gap-3 sm:gap-4">
              {Object.entries(statusCounts).map(([status, count]) => (
                <div key={status} className="bg-zinc-50 dark:bg-zinc-800 p-4 sm:p-6 rounded-xl sm:rounded-2xl">
                  <div className="text-3xl sm:text-5xl font-semibold tabular-nums mb-1">{count}</div>
                  <div className="capitalize text-xs sm:text-sm tracking-wider text-zinc-500">
                    {status.replace('_', ' ')}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-12 mt-2 sm:mt-4">
            <h3 className="font-semibold mb-3 sm:mb-4 text-base sm:text-lg">All Project Tasks</h3>
            <div className="bg-white dark:bg-zinc-900 rounded-2xl sm:rounded-3xl overflow-x-auto border">
              <div className="min-w-[600px] md:max-w-7xl mx-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="px-4 sm:px-8 py-3 sm:py-5 text-left text-xs sm:text-sm font-semibold whitespace-nowrap">Task</th>
                      <th className="px-4 sm:px-8 py-3 sm:py-5 text-left text-xs sm:text-sm font-semibold whitespace-nowrap">Project</th>
                      <th className="px-4 sm:px-8 py-3 sm:py-5 text-left text-xs sm:text-sm font-semibold whitespace-nowrap">Assigned To</th>
                      <th className="px-4 sm:px-8 py-3 sm:py-5 text-left text-xs sm:text-sm font-semibold whitespace-nowrap">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {tasks.map(task => (
                      <tr key={task.id} className="hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors">
                        <td className="px-4 sm:px-8 py-3 sm:py-5 font-medium text-sm sm:text-base whitespace-nowrap">{task.title}</td>
                        <td className="px-4 sm:px-8 py-3 sm:py-5 text-zinc-600 text-sm sm:text-base whitespace-nowrap">{task.projectName}</td>
                        <td className="px-4 sm:px-8 py-3 sm:py-5 text-xs sm:text-sm text-zinc-500 whitespace-nowrap">
                          {task.assignedTo || 'Unassigned'}
                        </td>
                        <td className="px-4 sm:px-8 py-3 sm:py-5 whitespace-nowrap">
                          <span className={`inline-block px-2 sm:px-3 py-1 text-xs rounded-full capitalize whitespace-nowrap
                            ${task.status === 'done' ? 'bg-emerald-100 text-emerald-700' : 
                              task.status === 'in_progress' ? 'bg-amber-100 text-amber-700' : 
                              'bg-zinc-100 text-zinc-600'}`}>
                            {task.status || 'pending'}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            {/* Scroll indicator for mobile */}
            <div className="text-center text-xs text-zinc-400 lg:hidden mt-2">
              ← Scroll horizontally to see more →
            </div>
          </div>
        </div>
      )}
    </div>
  );
}