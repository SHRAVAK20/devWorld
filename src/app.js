const express = require('express');
const bcrypt = require('bcrypt');
const connectDb = require('./config/database');
const User = require('./models/user');
const { validateSignUpData } = require('./utils/validation');
const cookieParser = require('cookie-parser')
const jwt = require('jsonwebtoken')

const app = express();

app.use(express.json());
app.use(cookieParser());

app.post('/signup', async(req, res) => {

  try{

    validateSignUpData(req);

    const {firstName, lastName, emailId, age, gender, skills, password} = req.body;

    const passwordHash =  await bcrypt.hash(password, 10);

    const user = new User({
      firstName, 
      lastName, 
      emailId, 
      age,
      gender,
      skills,
      password: passwordHash,
    })

    await user.save();
    res.send('User added successfully');
  } catch(err) {
    res.status(400).send('Error : '  + err.message);
  }
})

app.post('/login', async(req, res) => {
  try{
    const {emailId, password} = req.body;

    const user = await User.findOne({ emailId: emailId});

    if(!user) {
      throw new Error('Invalid credentials');
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      throw new Error('Invalid credentials');
    } else {

      const token = jwt.sign({_id: user._id}, 'DEV@Tinder$790');
      res.cookie('token', token);
      res.send('Login successful !!');

    }

  } catch(err) {
    res.status(400).send('Error : '  + err.message);
  }
})

app.get('/profile', async(req, res) => {
  try {
    const cookies = req.cookies;
    const { token } = cookies;

    const decodedMessage = jwt.verify(token, 'DEV@Tinder$790');

    const { _id } = decodedMessage;

    const user = await User.findById(_id);

    res.send(user);
  } catch(err) {
    res.status(400).send('Error : '  + err.message);
  }
})

app.post('/user', async (req, res) => {
  try{
    const users = await User.find({ emailId: req.body.emailId })
    if(users.length === 0) {
      res.send('No user exist with this email id')
    }
    res.send(users)
  } catch(err) {
    res.status(404).send('Unable to find any user with given emaiId ' + err.message)
  }
})

app.delete('/user', async (req, res) => {
  try{
    const users = await User.findByIdAndDelete({ _id : req.body.userId })
    res.send('User deleted successfully')
  } catch(err) {
    res.status(404).send('Unable to find any user with given emaiId ' + err.message)
  }
})

app.patch('/user/:userId', async (req, res) => {
  const userId = req.params?.userId;
  const data = req.body;

  try{

    const ALLOWED_UPDATES = ['skills', 'about', 'gender', 'age', 'photoUrl'];

    const isUpdateAllowed = Object.keys(data).every((k) => 
      ALLOWED_UPDATES.includes(k)
    );

    if(!isUpdateAllowed) {
      throw new Error('Update not allowed');
    }

    if(data.skills.length > 10) {
      throw new Error('skills can nt be more than 10');
    }

    const user = await User.findByIdAndUpdate({_id: userId}, data, 
      {
        returnDocument : 'before',
        runValidators: true,
      }
    );
    console.log(user);
    res.send('user updated successfully');
  } catch(err) {
    res.status(400).send('Something went worng ' + err.message)
  }
})

app.get('/feed', async (req, res) => {
  try{
    const users = await User.find({});
    res.send(users);
  }catch(err) {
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

