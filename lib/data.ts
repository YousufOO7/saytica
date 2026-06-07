import modelsData from '../models.json';
import tasksData from '../tasks.json';

export type Model = {
  id: string;
  name: string;
  provider: string;
  accuracy: number | null;
  latencyMs: number;
  costPer1k: number | null;
  evaluatedAt: string | null;
};

export type Task = {
  id: string;
  title: string;
  projectId: string;
  projectName: string;
  clientId: string;
  assignedTo: string | null;
  status: string;
};

export const models: Model[] = modelsData.map(m => ({
  ...m,
  name: m.name.trim(),
  provider: m.provider.trim(),
}));

export const tasks: Task[] = tasksData;