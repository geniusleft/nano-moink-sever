import { serve } from '@hono/node-server';
import { Hono } from 'hono';

const app = new Hono();

app.get('/', (c) =>
  c.html('<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><title></title></head><body></body></html>'),
);

serve(
  { fetch: app.fetch, hostname: '127.0.0.1', port: 3000 },
  () => console.log('Listening on http://127.0.0.1:3000'),
);
