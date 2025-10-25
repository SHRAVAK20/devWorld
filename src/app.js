const express = require('express');
const connectDb = require('./config/database');
const User = require('./models/user');

const app = express();

app.post('/signup', async(req, res) => {

  const user = new User({
    firstName: 'shravak',
    lastName: 'choudhary',
    email: 'srk@gmail.com',
    age: 29,
    password: 'srk@123'
  })

  try{
    await user.save();
    res.send('User added successfully');
  } catch {
    res.status(400).send('Error adding user to db');
  }
})

connectDb().then(() => {
  console.log('Connected to db successfully')

  app.listen(7777, () => {
    console.log('Server is successfully listem on port 7777...');
  }
);
}).catch(() => {
  console.log('Error in connceting to db');
})

