const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.DASHBOARD_PORT || 4000;
const PUBLIC_DIR = path.join(__dirname, 'public');

function sendFile(res, filePath, contentType = 'text/html') {
  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Internal Server Error');
      return;
    }
    res.writeHead(200, { 'Content-Type': contentType });
    res.end(data);
  });
}

const server = http.createServer((req, res) => {
  const url = req.url === '/' ? '/index.html' : req.url;
  const safePath = path.normalize(url).replace(/^(\.\.[/\\])+/, '');
  const filePath = path.join(PUBLIC_DIR, safePath);

  const ext = path.extname(filePath).toLowerCase();
  const contentTypeMap = {
    '.html': 'text/html; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.js': 'application/javascript; charset=utf-8',
  };
  const contentType = contentTypeMap[ext] || 'text/plain; charset=utf-8';

  fs.stat(filePath, (err, stats) => {
    if (err || !stats.isFile()) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Not Found');
      return;
    }
    sendFile(res, filePath, contentType);
  });
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`스트레스 인사이트 대시보드 서버가 http://localhost:${PORT} 에서 실행 중입니다.`);
  console.log(`브라우저에서 http://localhost:${PORT} 을 열어주세요.`);
}).on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.error(`포트 ${PORT}가 이미 사용 중입니다.`);
    console.error('다른 포트를 사용하려면 DASHBOARD_PORT 환경 변수를 설정하세요.');
  } else {
    console.error('서버 오류:', err);
  }
  process.exit(1);
});

console.log(`서버 시작 중... (포트: ${PORT})`);

