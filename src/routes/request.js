const express = require('express');
const { userAuth } = require('../middlewares/auth');
const ConnectionRequest = require('../models/connectionRequest');
const mongoose = require('mongoose');
const User = require('../models/user');

const requestRouter = express.Router();

requestRouter.post('/request/send/:status/:toUserId', userAuth, async (req, res) => {
  
  try {
    const fromUserId = req.user._id;
    const toUserId = req.params.toUserId;
    const status = req.params.status;

    const allowedStatusType = ['ignored', 'intrested'];

    if(!allowedStatusType.includes(status)) {
      return res
              .status(400)
              .json({message: 'Invalid status type ' + status})
    }

    const toUser = await User.findById(toUserId);

    if(!toUser) {
      return res
              .status(400)
              .json({message: 'User not found'})
    }

    const existingConnectionRequest = await ConnectionRequest.findOne({
      $or: [
        {fromUserId, toUserId},
        {fromUserId: toUserId, toUserId: fromUserId},
      ]
    })

    console.log('existingConnectionRequest', existingConnectionRequest);

    if(existingConnectionRequest) {
      return res
              .status(400)
              .json({message: 'Connection request already exist'})
    }

    const connectionRequest = new ConnectionRequest({
      fromUserId,
      toUserId,
      status,
    })

    const data = await connectionRequest.save();

    res.json({
      message: req.user.firstName + " is " + status + " "  + toUser.firstName + ' request',
      data,
    })

    
  } catch(err) {
    res.status(400).send('Error : '  + err.message);
  }
})

requestRouter.post('/request/review/:status/:requestId', userAuth, async (req, res) => {
  try {
    const {status, requestId} = req.params;

    const loggedInUser = req.user;
    const allowedStatusType = ['accepted', 'rejected'];

    if(!allowedStatusType.includes(status)) {
      return res
              .status(400)
              .json({message: 'Status not allowed' + status})
    }

    const connectionRequest = await ConnectionRequest.findOne({
      _id: requestId,
      toUserId: loggedInUser._id,
      status: 'intrested',
    })

    if(!connectionRequest) {
      return res.status(404).json({message: 'No request found'});
    }

    connectionRequest.status = status;

    const data = await connectionRequest.save();

    res.json({
      message: "connection Request" + status,
      data
    })


  } catch(err) {
    res.status(400).send('Error : '  + err.message);
  }
})

module.exports = requestRouter;