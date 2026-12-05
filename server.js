const http = require("http");
const port = process.env.PORT || 3000;

http.createServer((req, res) => {
  res.end("Bonjour depuis Node.js sur mon PaaS !");
}).listen(port, "127.0.0.1");