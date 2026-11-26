import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';

const files = {
  '/': ['index.html', 'text/html'],
  '/index.html': ['index.html', 'text/html'],
  '/styles.css': ['styles.css', 'text/css'],
  '/site.js': ['site.js', 'text/javascript']
};
const port = Number(process.env.PORT ?? 3000);
createServer(async (request, response) => {
  const path = new URL(request.url, 'http://localhost').pathname;
  const file = Object.hasOwn(files, path) ? files[path] : undefined;
  if (!file) {
    response.writeHead(404).end('Page not found');
    return;
  }
  const [name, type] = file;
  try {
    const data = await readFile(new URL('../dist/' + name, import.meta.url));
    response.writeHead(200, { 'Content-Type': type + '; charset=utf-8' }).end(data);
  } catch {
    response.writeHead(500).end('Unable to read build output');
  }
}).listen(port, '127.0.0.1', () => console.log('Hotel preview at http://127.0.0.1:' + port));
