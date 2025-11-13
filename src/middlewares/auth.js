const User = require("../models/user");
const jwt = require('jsonwebtoken')

const userAuth = async (req, res, next) => {
  try{
    const cookies = req.cookies;
    const { token } = cookies;

    if(!token) {
      return res.status(401).send('Please Login !!!')
      // throw new Error('Token not valid');
    }

    const decodedMessage = jwt.verify(token, 'DEV@Tinder$790');

    const { _id } = decodedMessage;

    const user = await User.findById(_id);

    if(!user) {
      throw new Error('user not found')
    }

    req.user = user;
    next();
  } catch (err) {
    res.status(404).send('Error: ' + err.message);
  }
}

module.exports = {
  userAuth,
}