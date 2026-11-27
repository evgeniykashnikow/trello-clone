import { createServer } from 'node:http';
import { getTasks, getTaskById, createTaskApi } from '@/controllers/tasks.js';

const server = createServer(async (req, res) => {
  const { method, url } = req;

  if (method === 'GET' && url === '/tasks') {
    getTasks(res);
  } else if (method === 'GET' && url?.startsWith('/tasks/')) {
    const id = url.split('/tasks/')[1];
    getTaskById(res, id);
  } else if (method === 'POST' && url === '/tasks') {
    await createTaskApi(req, res);
  } else {
    res.writeHead(404);
    res.end('Not Found');
    return;
  }
});

server.listen(3000);
