import mongoose from "mongoose";

export const connectDb = async() => {
  try {
    mongoose.connection.on("connected",()=>
      console.log("Database is connected"));

      await mongoose.connect(`${process.env.MONGODB_URL}/learn`)

  } catch (error) {
    console.log(error)
  }
}