const express = require('express');
const { userAuth } = require('../middlewares/auth');

const requestRouter = express.Router();

requestRouter.post('/sendconnectionrequest', userAuth, async (req, res) => {
  
  try {
    const user = req.user;
    res.send(user.firstName + ' Connection request sent');
  } catch(err) {
    res.status(400).send('Error : '  + err.message);
  }
})

module.exports = requestRouter;