const mongoose = require('mongoose');

const connectDb = async () => {
  mongoose.connect(
    'mongodb+srv://shravak_db:zg4bIfDeXUCF6Lrc@cluster0.netq4hm.mongodb.net/devTinder'
  );
}

module.exports = connectDb;
