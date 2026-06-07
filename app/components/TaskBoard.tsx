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
    return <div className="py-20 text-center">Loading tasks...</div>;
  }

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-semibold tracking-tight">Task Board</h2>
        <p className="text-zinc-500 mt-1">Annotation workflow management</p>
      </div>

      {role === 'annotator' ? (
        <div>
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-semibold">My Assigned Tasks ({myTasks.length})</h3>
            <div className="text-sm text-emerald-600">You can advance task status forward</div>
          </div>

          <div className="grid gap-4">
            {myTasks.length === 0 ? (
              <div className="bg-white dark:bg-zinc-900 p-12 rounded-3xl text-center text-zinc-500">
                No tasks assigned to you
              </div>
            ) : (
              myTasks.map(task => {
                const nextStatus = getNextStatus(task.status);
                return (
                  <div key={task.id} className="bg-white dark:bg-zinc-900 p-6 rounded-3xl border border-zinc-100 dark:border-zinc-800 flex items-center justify-between group">
                    <div className="flex-1">
                      <div className="font-medium">{task.title}</div>
                      <div className="text-sm text-zinc-500 mt-1">
                        {task.projectName} • {task.assignedTo}
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <div className={`px-4 py-1.5 text-xs font-medium rounded-full capitalize
                        ${task.status === 'done' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30' : 
                          task.status === 'in_progress' ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/30' : 
                          'bg-zinc-100 text-zinc-600 dark:bg-zinc-800'}`}>
                        {task.status || 'unknown'}
                      </div>
                      
                      {nextStatus && (
                        <button
                          onClick={() => updateTaskStatus(task.id, nextStatus)}
                          disabled={updating === task.id}
                          className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-2xl transition disabled:opacity-50"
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
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 bg-white dark:bg-zinc-900 rounded-3xl p-8 border">
            <div className="flex justify-between">
              <div>
                <div className="text-sm uppercase tracking-widest text-zinc-500">OVERALL PROGRESS</div>
                <div className="text-6xl font-semibold mt-3 tabular-nums">{completionRate}<span className="text-4xl">%</span></div>
              </div>
              <div className="text-right">
                <div className="text-4xl font-mono text-emerald-600">{statusCounts.done}</div>
                <div className="text-sm text-zinc-500">Completed</div>
              </div>
            </div>
            
            <div className="h-2.5 bg-zinc-100 dark:bg-zinc-800 rounded-full mt-8 overflow-hidden">
              <div className="h-2.5 bg-emerald-500 rounded-full" style={{width: `${completionRate}%`}}></div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white dark:bg-zinc-900 rounded-3xl p-8 border">
            <h3 className="font-semibold mb-6">Status Breakdown</h3>
            <div className="grid grid-cols-3 gap-4">
              {Object.entries(statusCounts).map(([status, count]) => (
                <div key={status} className="bg-zinc-50 dark:bg-zinc-800 p-6 rounded-2xl">
                  <div className="text-5xl font-semibold tabular-nums mb-1">{count}</div>
                  <div className="capitalize text-sm tracking-wider text-zinc-500">
                    {status.replace('_', ' ')}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-12 mt-4">
            <h3 className="font-semibold mb-4">All Project Tasks</h3>
            <div className="bg-white dark:bg-zinc-900 rounded-3xl overflow-hidden border">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="px-8 py-5 text-left">Task</th>
                    <th className="px-8 py-5 text-left">Project</th>
                    <th className="px-8 py-5 text-left">Assigned To</th>
                    <th className="px-8 py-5 text-left">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {tasks.map(task => (
                    <tr key={task.id} className="hover:bg-zinc-50 dark:hover:bg-zinc-800">
                      <td className="px-8 py-5 font-medium">{task.title}</td>
                      <td className="px-8 py-5 text-zinc-600">{task.projectName}</td>
                      <td className="px-8 py-5 text-sm text-zinc-500">
                        {task.assignedTo || 'Unassigned'}
                      </td>
                      <td className="px-8 py-5">
                        <span className={`inline-block px-3 py-1 text-xs rounded-full capitalize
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
        </div>
      )}
    </div>
  );
}
