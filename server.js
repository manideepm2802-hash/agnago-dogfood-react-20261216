const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 0;

function send(res, status, body, type) {
  res.writeHead(status, { 'Content-Type': type || 'application/json' });
  res.end(typeof body === 'string' ? body : JSON.stringify(body));
}

const server = http.createServer((req, res) => {
  const url = req.url || '/';
  if (url === '/' || url.startsWith('/health') || url.startsWith('/index.html')) {
    const html = fs.readFileSync(path.join(__dirname, 'public', 'index.html'), 'utf-8');
    send(res, 200, html, 'text/html; charset=utf-8');
    return;
  }
  send(res, 404, { error: 'not found' });
});

server.listen(PORT, '127.0.0.1', () => {
  const addr = server.address();
  console.log(`[cedar-ticket-board] listening on ${typeof addr === 'object' && addr ? addr.port : PORT}`);
});
