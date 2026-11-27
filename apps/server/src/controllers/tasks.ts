import { send } from '@/utils/send.js';
import { Tasks } from '@/mock.js';
import { ServerResponse, IncomingMessage } from 'node:http';
import { readBody } from '@/utils/readBody.js';
import { createTask } from '@/models/task.js';

export const getTasks = (res: ServerResponse) => {
  send({ res, status: 200, data: Tasks });
};

export const getTaskById = (res: ServerResponse, id: string) => {
  const task = Tasks.find((task) => task.id === id);

  if (!task) {
    res.writeHead(404);
    res.end('Task Not Found');
    return;
  }

  send({ res, status: 200, data: task });
};

export const createTaskApi = async (req: IncomingMessage, res: ServerResponse) => {
  const raw = await readBody(req);

  if (typeof raw === 'string') {
    try {
      const request = JSON.parse(raw);
      if (!request.title) {
        res.writeHead(400, 'Task title is required');
        res.end();
        return;
      }

      const id = createTask(request);

      res.writeHead(201);
      res.end(id);
    } catch (e) {
      res.writeHead(500);
      res.end(JSON.stringify(e));
    }
  }
};
