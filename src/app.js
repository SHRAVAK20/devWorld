const express = require('express');

const app = express();
app.get('/user', (req, res) => {
  res.send({"firstName": 'shravak', 'lastName': 'choudhary'})
})

app.post('/user', (req, res) => {
  res.send('Data Saved successfully to DB!!!')
})

app.use('/test', (req, res) => {
  res.send('Hello From server!!');
})

app.listen(7777, () => {
  console.log('Server is successfully listem on port 7777...');
});