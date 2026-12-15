const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send(`
    <body style="font-family:sans-serif;text-align:center;margin-top:15%;background:#e8f1ff">
      <h1>Hello from my demo app md🚀</h1>
      <p>Version 4</p>
    </body>`);
});

app.listen(PORT, () => console.log(`Running on port ${PORT}`));
