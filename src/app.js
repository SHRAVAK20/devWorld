const express = require('express');
const bcrypt = require('bcrypt');
const connectDb = require('./config/database');
const User = require('./models/user');
const { validateSignUpData } = require('./utils/validation');
const cookieParser = require('cookie-parser')
const jwt = require('jsonwebtoken');
const { userAuth } = require('./middlewares/auth');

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

      const token = jwt.sign({_id: user._id}, 'DEV@Tinder$790', {expiresIn: '1d'});
      res.cookie('token', token);
      res.send('Login successful !!');

    }

  } catch(err) {
    res.status(400).send('Error : '  + err.message);
  }
})

app.get('/profile', userAuth, async(req, res) => {
  try {
    const user = req.user;
    res.send(user);
  } catch(err) {
    res.status(400).send('Error : '  + err.message);
  }
})

app.post('/sendconnectionrequest', userAuth, async (req, res) => {
  
  try {
    const user = req.user;
    res.send(user.firstName + ' Connection request sent');
  } catch(err) {
    res.status(400).send('Error : '  + err.message);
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

