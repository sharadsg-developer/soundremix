import app from '../server.ts';

export default function handler(req: any, res: any): void {
  const requestUrl = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);
  const originalPath = requestUrl.searchParams.get('__originalPath');

  if (originalPath) {
    requestUrl.searchParams.delete('__originalPath');
    req.url = originalPath + requestUrl.search;
  }

  app.attach(req, res);
}
