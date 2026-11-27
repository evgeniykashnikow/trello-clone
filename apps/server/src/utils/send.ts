import { ServerResponse } from 'node:http';

type sendParams = {
  res: ServerResponse;
  status: number;
  data: unknown;
};

export const send = ({ res, status, data }: sendParams) => {
  res.writeHead(status, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(data));
};
