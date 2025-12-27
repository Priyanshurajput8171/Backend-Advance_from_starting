import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  email:{type : String,required : true , uniqe : true},
  name:{type : String,required : true},
  password:{type : String,required : true , minlength: 6},
  phone:{type : Number,required : true , uniqe : true},
},{timestamps:true})

const User = mongoose.model("User",userSchema);

export default User;