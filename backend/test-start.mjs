import mongoose from 'mongoose';

console.log('mongoose version:', mongoose.version);
console.log('node version:', process.version);
console.log('Attempting connection...');

try {
  await mongoose.connect('mongodb://127.0.0.1:27017/dinidu-hardware', {
    serverSelectionTimeoutMS: 5000,
  });
  console.log('Connected to MongoDB!');
  await mongoose.disconnect();
  console.log('Disconnected.');
} catch (err) {
  console.error('Connection error:', err.message);
}
process.exit(0);
