import mongoose from 'mongoose';
import dotenv from 'dotenv';
import app from './app';

dotenv.config();
const PORT = process.env.PORT || 3001;
const MONGO = process.env.MONGO_URL || 'mongodb://localhost:27017/microservices';


mongoose.connect(MONGO).then(() => {
  console.log('DB connected');
  app.listen(PORT, () => console.log(`Service listening on $3001`));
}).catch((err) => {
  console.error('Mongo connect error', err);
  process.exit(1);
});
