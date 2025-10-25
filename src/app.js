const express = require('express');
const connectDb = require('./config/database');
const User = require('./models/user');

const app = express();

app.use(express.json());

app.post('/signup', async(req, res) => {

  const user = new User(req.body)

  try{
    await user.save();
    res.send('User added successfully');
  } catch {
    res.status(400).send('Error adding user to db');
  }
})

app.post('/user', async (req, res) => {
  try{
    const users = await User.find({ emailId: req.body.emailId })
    if(users.length === 0) {
      res.send('No user exist with this email id')
    }
    res.send(users)
  } catch{
    res.status(404).send('Unable to find any user with given emaiId')
  }
})

app.delete('/user', async (req, res) => {
  try{
    const users = await User.findByIdAndDelete({ _id : req.body.userId })
    res.send('User deleted successfully')
  } catch{
    res.status(404).send('Unable to find any user with given emaiId')
  }
})

app.patch('/user', async (req, res) => {
  const userId = req.body.userId;
  const data = req.body;

  try{
    const user = await User.findByIdAndUpdate({_id: userId}, data, 
      // {returnDocument : 'before'}
    );
    console.log(user);
    res.send('user updated successfully');
  } catch {
    res.status(400).send('Something went worng')
  }
})

app.get('/feed', async (req, res) => {
  try{
    const users = await User.find({});
    res.send(users);
  }catch {
    res.status(404).send('Unable to find any user')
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

