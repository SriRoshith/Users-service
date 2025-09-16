import { Schema, model } from 'mongoose';

interface IUser { name: string; email: string; createdAt?: Date; }

const UserSchema = new Schema<IUser>({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  createdAt: { type: Date, default: Date.now }
});

export default model<IUser>('User', UserSchema);
