import type { IncomingMessage, ServerResponse } from 'node:http';
import app from '../server.ts';

// One Vercel Node.js Function handles all API routes through Tinyhttp.
export default async function handler(
  request: IncomingMessage,
  response: ServerResponse,
): Promise<void> {
  await app.handler(request as any, response as any);
}
