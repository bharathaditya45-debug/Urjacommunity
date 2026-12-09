import type { IncomingMessage, ServerResponse } from 'node:http';
import { REFERENCE_ASSUMPTIONS } from '../../shared/referenceAssumptions.ts';

export default function handler(req: IncomingMessage, res: ServerResponse): void {
  if (req.method && req.method !== 'GET') {
    res.statusCode = 405;
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.end(JSON.stringify({ error: 'Method Not Allowed' }));
    return;
  }

  res.statusCode = 200;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=300, s-maxage=300');
  res.end(JSON.stringify(REFERENCE_ASSUMPTIONS));
}
