const express = require('express');
const app = express();
const PORT = 5000;

app.get('/', (req, res) => {
  const uptimeSec = process.uptime().toFixed(0);
  const memoryMB = (process.memoryUsage().rss / 1024).toFixed(2);
  
  res.send(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>Manoj Server Dashboard</title>
      <style>
        body {
          background: linear-gradient(to bottom, #0d1b2a, #1b263b);
          color: #e0e1dd;
          font-family: Arial, sans-serif;
          text-align: center;
          padding-top: 50px;
        }
        .box {
          border: 2px solid #00b4d8;
          border-radius: 15px;
          padding: 20px;
          margin: 15px auto;
          width: 300px;
          background: #415a77;
        }
        .value {
          color: #90e0ef;
          font-size: 32px;
          font-weight: bold;
        }
        .label { color: #e0e1dd; font-size: 18px; }
        h1 { color: #00b4d8; }
      </style>
    </head>
    <body>
      <h1>🔥 Manoj Server Dashboard 🔥</h1>
      <h2>⚡ Port: ${PORT} ⚡</h2>
      
      <div class="box">
        <div class="label">Memory Used</div>
        <div class="value">${memoryMB} MB</div>
      </div>
      
      <div class="box">
        <div class="label">Server Uptime</div>
        <div class="value">${uptimeSec} sec</div>
      </div>
      
      <div class="box">
        <div class="label">Node Version</div>
        <div class="value">${process.version}</div>
      </div>
      
    </body>
    </html>
  `);
});

app.listen(PORT, () => {
  console.log(`⚡ Dashboard running at http://localhost:${PORT}`);
});