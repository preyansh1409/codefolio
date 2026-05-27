require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');

const checkUser = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    const user = await User.findOne({ username: 'cyberpunk' });
    if (user) {
      console.log('User found:');
      console.log('  Name:', user.name);
      console.log('  Username:', user.username);
      console.log('  SelectedTemplate:', user.selectedTemplate);
    } else {
      console.log('User "cyberpunk" not found!');
    }
    process.exit(0);
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

checkUser();
