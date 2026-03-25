import mongoose, { Schema } from "mongoose";


const userSchema = new Schema(
  {
    googleId: {
      type: String,
      unique: true,
      sparse: true
    },
    fullname: {
      type: String,
      uppercase: true,
      maxlength: 20,
      minlength: 3,
      trim: true,
    },
    username: {
      type: String,
      lowercase: true,
      unique: true,
      maxlength: 20,
      minlength: 3,
      trim: true,
    },
    email: {
      type: String,
      lowercase: true,
      unique: true,
      maxlength: 50,
      trim: true,
    },
    password: {
      type: String,
      minlength: 6,
      trim: true,
    },
    image: {
      type: String,
      default:
        "https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_960_720.png",
    },
    bio: {
      type: String,
      maxlength: 150,
      trim: true,
    },
    private: {
      type: Boolean,
      default: true,
    }
  },
  { timestamps: true }
);



const User =  mongoose.model("User", userSchema);

export default User;