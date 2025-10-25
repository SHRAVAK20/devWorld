const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  firstName: {
    type: String,
    required: true,
    minLength: 4,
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
  },
  password: {
    type: String,
    required: true,
  },
  age: {
    type: String,
    min: 18,
  },
  gender: {
    type: String,
    validate(value) {
      if(!['male', 'female', 'others'].includes(value)) {
        throw new Error('Gender is not valid');
      }
    }
  },
  photoUrl: {
    type: String,
    default: 'https://placeholderimagegenerator.com/wp-content/uploads/2024/12/Light-person-placeholder-image-portrait_png_.png'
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

const User = mongoose.model('User', userSchema)

module.exports = User;
