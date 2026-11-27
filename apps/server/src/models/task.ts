import { Tasks } from '@/mock.js';
import * as crypto from 'node:crypto';

type Task = {
  id: number;
  title: string;
  description: string;
};

type TaskRequest = {
  title: string;
  description: string;
};

export const createTask = ({ title, description }: TaskRequest) => {
  const task = { id: crypto.randomUUID(), title, description };
  Tasks.push(task);
  return task.id;
};
