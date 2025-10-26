const mongoose = require('mongoose');
const validator = require('validator');
const jwt = require('jsonwebtoken')
const bcrypt = require('bcrypt')

const userSchema = new mongoose.Schema({
  firstName: {
    type: String,
    required: true,
    minLength: 4,
    index: true,
  },
  lastName: {
    type: String,
  },
  emailId: {
    type: String,
    lowercase: true,
    required: true,
    unique: true,
    trim: true,
    validate(value) {
      if(!validator.isEmail(value)) {
        throw new Error('Invalid email address');
      }
    }
  },
  password: {
    type: String,
    required: true,
        validate(value) {
      if(!validator.isStrongPassword(value)) {
        throw new Error('Enter streing password');
      }
    }
  },
  age: {
    type: String,
    min: 18,
  },
  gender: {
    type: String,
    enum: {
      values: ['male', 'female', 'others'],
      message: `{VALUE} is not valid gender type`,
    },
    validate(value) {
      if(!['male', 'female', 'others'].includes(value)) {
        throw new Error('Gender is not valid');
      }
    }
  },
  photoUrl: {
    type: String,
    default: 'https://placeholderimagegenerator.com/wp-content/uploads/2024/12/Light-person-placeholder-image-portrait_png_.png',
    validate(value) {
      if(!validator.isURL(value)) {
        throw new Error('Invalid Photo URL');
      }
    }
  },
  about: {
    type: String,
    default: 'This is default value'
  },
  skills: {
    type: [String],
  },
},
{
  timestamps: true,
}
);

userSchema.methods.getJWT = async function () {

  const user = this;

  const token = await jwt.sign({_id: user._id}, 'DEV@Tinder$790', {expiresIn: '1d'});
  
  return token;
}

userSchema.methods.validatePassword = async function (passwordInputByUser) {

  const user = this;
  const passwordHash = user.password

  const isPasswordValid = await bcrypt.compare(passwordInputByUser, passwordHash);

  return isPasswordValid;
}

const User = mongoose.model('User', userSchema)

module.exports = User;
