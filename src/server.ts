import http from "node:http";

const server = http.createServer((req, res) => {
  console.log(req)
let body = "";
    req.on('data', chunk => body += chunk);
  req.on('end', () => {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ message: 'hello' }));
  });
})

server.listen(3000);




// import http from 'node:http';

// const server = http.createServer((req, res) => {
//   // req is a readable stream of the incoming request
//   // res is a writable stream for the response
//   let body = '';
  // req.on('data', chunk => body += chunk);
  // req.on('end', () => {
  //   res.writeHead(200, { 'Content-Type': 'application/json' });
  //   res.end(JSON.stringify({ message: 'hello' }));
  // });
// });

// server.listen(3000);

// import { createServer, IncomingMessage, ServerResponse } from 'node:http';
// import { URL } from 'node:url';

// const PORT = 3000;

// const server = createServer((req: IncomingMessage, res: ServerResponse) => {
//   const url = new URL(req.url || '/', `http://${req.headers.host}`);
//   console.log(`[${new Date().toISOString()}] ${req.method} ${url.pathname}`);

//   // Basic response
//   res.writeHead(200, { 'Content-Type': 'application/json' });
//   res.end(JSON.stringify({
//     message: 'Hello from raw TS HTTP server! 🚀',
//     method: req.method,
//     path: url.pathname,
//     query: Object.fromEntries(url.searchParams)
//   }));
// });

// server.listen(PORT, () => {
//   console.log(`Server running at http://localhost:${PORT}`);
// });

// // Graceful shutdown (important for learning infra too)
// process.on('SIGINT', () => {
//   console.log('Shutting down gracefully...');
//   server.close(() => process.exit(0));
// });