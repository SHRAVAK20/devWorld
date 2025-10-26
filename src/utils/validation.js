const validator = require('validator')

const validateSignUpData =  (req) => {
  const {firstName, lastName, emailId, password} = req.body;
  if(!firstName || !lastName) {
    throw new Error('Pls enter valid name');
  } else if(!validator.isEmail(emailId)) {
    throw new Error('Plss enter valid email id');
  } else if(!validator.isStrongPassword(password)) {
    throw new Error('Pls enter strongest password');
  }
}

const validateEditProfileData = (req) => {
  const allowedEditFileds = ['firstName', 'lastName', 'emailId', 'age', 'gender', 'about', 'photoUrl', 'skills'];

  const isEditAllowed = Object.keys(req.body).every((field) => allowedEditFileds.includes(field));

  return isEditAllowed;
}

module.exports = {
  validateSignUpData,
  validateEditProfileData,
}