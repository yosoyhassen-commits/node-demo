const http = require("http");
const port = process.env.PORT || 3000;

http.createServer((req, res) => {
  res.end("Bonjour depuis Node.js sur mon PaaS c est un changement qui j ai effectue 2!");
}).listen(port, "127.0.0.1");