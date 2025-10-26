const express = require('express');
const { userAuth } = require('../middlewares/auth');
const User = require('../models/user');
const { validateSignUpData } = require('../utils/validation');
const bcrypt = require('bcrypt')

const authRouter = express.Router();

authRouter.post('/signup', async(req, res) => {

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

authRouter.post('/login', async(req, res) => {
  try{
    const {emailId, password} = req.body;

    const user = await User.findOne({ emailId: emailId});

    if(!user) {
      throw new Error('Invalid credentialsss');
    }

    const isPasswordValid = await user.validatePassword(password);

    if (!isPasswordValid) {
      throw new Error('Invalid credentials');
    } else {

      const token = await user.getJWT();

      res.cookie('token', token);
      res.send('Login successful !!');

    }

  } catch(err) {
    res.status(400).send('Error : '  + err.message);
  }
})

authRouter.post('/logout', async (req, res) => {
  res.cookie('token', null, {
    expires: new Date(Date.now()),
  });
  res.send('Log out successful');
})

module.exports = authRouter;