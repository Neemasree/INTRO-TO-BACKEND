import mongoose from "mongodb";
const connectDB = async() =>{
    try{
      const connectionInstance=await mongoose.connectDB(`${process.env.MONGODB_URI}`)
      console.log(`monogodb connected !!!
      ${connectionInstance.connection.host}`);
    }catch{
      console.log("mongodb connection failes",error);
      process.exit(1);
    }
}
export default connectDB;