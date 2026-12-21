const http = require('http');
const fs = require('fs');
const path = require('path');
const root = __dirname;
const types = {'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.json':'application/json; charset=utf-8','.txt':'text/plain; charset=utf-8','.md':'text/plain; charset=utf-8','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.svg':'image/svg+xml','.ico':'image/x-icon'};
const server = http.createServer((req, res) => {
  try {
    let urlPath = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
    if (urlPath === '/') urlPath = '/cnc-for-robotics.html';
    if (!path.extname(urlPath)) urlPath += '.html';
    const filePath = path.normalize(path.join(root, urlPath));
    if (!filePath.startsWith(root)) { res.writeHead(403); return res.end('Forbidden'); }
    fs.readFile(filePath, (err, data) => {
      if (err) { res.writeHead(404, {'Content-Type':'text/html; charset=utf-8'}); return res.end('<h1>404 Not Found</h1><p><a href="/">CNC for Robotics</a></p>'); }
      res.writeHead(200, {'Content-Type': types[path.extname(filePath).toLowerCase()] || 'application/octet-stream', 'Cache-Control':'public, max-age=300'});
      res.end(data);
    });
  } catch (e) { res.writeHead(500); res.end('Server error'); }
});
const port = process.env.PORT || 3000;
server.listen(port, '0.0.0.0', () => console.log('metal-cnc-parts-guide listening on ' + port));
