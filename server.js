const http = require("http");
const fs = require("fs");
const path = require("path");

const server = http.createServer((req, res) => {
  // نحدد مسار ملف HTML
  const filePath = path.join(__dirname, "index.html");

  // نقرأ الملف
  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(500, { "Content-Type": "text/plain" });
      res.end("خطأ في قراءة الملف");
    } else {
      res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
      res.end(data);
    }
  });
});

// نشغل السيرفر على المنفذ 3000
server.listen(3000, () => {
  console.log("السيرفر يعمل على الرابط: http://localhost:3000");
});
