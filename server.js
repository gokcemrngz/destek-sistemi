const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());
app.use(express.static('public'));

let tickets = [];

// Ana sayfa
app.get('/', (req, res) => {
  res.send('Destek Sistemi Çalışıyor!');
});

app.post('/ticket', (req, res) => {
  const { name, issue } = req.body;

  if (!name || !issue) {
    return res.status(400).send('Eksik bilgi');
  }

  const ticket = {
    id: tickets.length + 1,
    name,
    issue
  };

  tickets.push(ticket);

  res.send(ticket);
});


app.get('/tickets', (req, res) => {
  res.send(tickets);
});

app.listen(port, () => {
  console.log("SUNUCU ÇALIŞIYOR → http://localhost:3000");
}); 
