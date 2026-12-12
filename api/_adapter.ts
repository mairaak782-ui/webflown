import type { IncomingMessage, ServerResponse } from 'node:http';
import type { ApiResult } from '../server/apiHandlers.ts';

async function readJsonBody(req: IncomingMessage): Promise<unknown> {
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (chunk: Buffer) => {
      raw += chunk.toString('utf8');
      if (raw.length > 102_400) {
        reject(new Error('Payload too large'));
      }
    });
    req.on('end', () => {
      if (!raw) return resolve({});
      try {
        resolve(JSON.parse(raw));
      } catch {
        reject(new Error('Invalid JSON'));
      }
    });
    req.on('error', reject);
  });
}

export async function runVercelHandler(
  req: IncomingMessage,
  res: ServerResponse,
  handler: (body: unknown, clientKey: string) => Promise<ApiResult>,
) {
  if (req.method !== 'POST') {
    res.statusCode = 405;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({ success: false, error: 'Method not allowed' }));
    return;
  }

  try {
    const body = await readJsonBody(req);
    const forwarded = req.headers['x-forwarded-for'];
    const clientKey =
      (typeof forwarded === 'string' ? forwarded.split(',')[0]?.trim() : undefined) ||
      req.socket?.remoteAddress ||
      'unknown';
    const result = await handler(body, clientKey);
    res.statusCode = result.status;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify(result.body));
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Request failed';
    res.statusCode = message === 'Payload too large' ? 413 : 400;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({ success: false, error: message }));
  }
}
