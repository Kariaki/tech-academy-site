import mongoose, { Document, Schema } from 'mongoose';

export interface IUser extends Document {
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber?: string;
  courseName: string;
  category: 'bootcamp' | 'course';
  paystackReference?: string;
}

const UserSchema: Schema = new Schema({
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  phoneNumber: { type: String },
  courseName: { type: String, required: true },
  category: { type: String, enum: ['bootcamp', 'course'], required: true },
  paystackReference: { type: String },
});

const User = mongoose.models.User || mongoose.model<IUser>('User', UserSchema);

export default User;
