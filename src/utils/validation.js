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

module.exports = {
  validateSignUpData,
}