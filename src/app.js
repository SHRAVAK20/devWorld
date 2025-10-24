const express = require('express');

const app = express();
app.get('/user', (req, res) => {
  res.send({"firstName": 'shravak', 'lastName': 'choudhary'})
})

app.post('/user', (req, res) => {
  res.send('Data Saved successfully to DB!!!')
})

app.use('/test', (req, res, next) => {
  console.log('1st response');
  next();
  // res.send('1st Hello From server!!');
}, 

(req, res, next) => {
  console.log('2st response');
  // res.send('2nd Hello From server!!');
  next();
})

app.use('/test', 
  [(req, res, next) => {
    console.log('3st response');
    next();
    // res.send('1st Hello From server!!');
  }, 

  (req, res) => {
    console.log('4st response');
    res.send('4nd Hello From server!!');
  }]
)

app.listen(7777, () => {
  console.log('Server is successfully listem on port 7777...');
});