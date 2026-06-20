// app.js - Aplikasi Node.js Super Sederhana

const http = require('http');

// Konfigurasi
const PORT = 3000;
const HOST = '0.0.0.0';

// Buat server HTTP
const server = http.createServer((req, res) => {
  // Log setiap request
  console.log(`📥 Request masuk: ${req.method} ${req.url}`);

  // Response dengan HTML sederhana
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>🐳 Halo Docker!</title>
      <style>
        body {
          font-family: Arial, sans-serif;
          display: flex;
          justify-content: center;
          align-items: center;
          height: 100vh;
          margin: 0;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
        }
        .container {
          text-align: center;
          padding: 40px;
          background: rgba(255,255,255,0.1);
          border-radius: 20px;
          backdrop-filter: blur(10px);
        }
        h1 { font-size: 3em; margin-bottom: 10px; }
        p { font-size: 1.2em; opacity: 0.9; }
        .emoji { font-size: 5em; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="emoji">🚀</div>
        <h1>Halo dari Docker!</h1>
        <p>Selamat! Aplikasimu berhasil berjalan di dalam container.</p>
        <p>🕒 Waktu server: ${new Date().toLocaleString('id-ID')}</p>
        <p>🖥️ Hostname: ${require('os').hostname()}</p>
      </div>
    </body>
    </html>
  `);
});

// Jalankan server
server.listen(PORT, HOST, () => {
  console.log('====================================');
  console.log('Server berjalan di Docker!');
  console.log(`URL: http://${HOST}:${PORT}`);
  console.log('====================================');
});
