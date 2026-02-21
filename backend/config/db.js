import mongoose from"mongoose";

const connectDb =async()=>{
    try {
         await mongoose.connect(process.env.MONGO_URL);
         console.log('mongodb has conected');
    } catch (error) {
        console.log("error" ,error);
    }
}
export default connectDb;