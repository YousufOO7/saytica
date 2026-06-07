import { NextResponse } from 'next/server';
import { tasks } from '@/lib/data';

let currentTasks = [...tasks];

export async function GET() {
  return NextResponse.json(currentTasks);
}

export async function POST(request: Request) {
  try {
    const { id, status } = await request.json();
    
    const taskIndex = currentTasks.findIndex(t => t.id === id);
    if (taskIndex === -1) {
      return NextResponse.json({ error: 'Task not found' }, { status: 404 });
    }

    if (!['pending', 'in_progress', 'done'].includes(status)) {
      return NextResponse.json({ error: 'Invalid status' }, { status: 400 });
    }

    currentTasks[taskIndex].status = status;
    return NextResponse.json(currentTasks[taskIndex]);
  } catch (error) {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }
}