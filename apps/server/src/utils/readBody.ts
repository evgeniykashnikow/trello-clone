import { IncomingMessage } from 'node:http';

export const readBody = (req: IncomingMessage) => {
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (chunk) => (raw += chunk));
    req.on('end', () => resolve(raw));
    req.on('error', reject);
  });
};
