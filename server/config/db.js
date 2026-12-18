import mongoose from "mongoose";


export const connectDB = async () => {
    const mongodbUri = process.env.MONGODB_URI;
    if(!mongodbUri){
        console.error("MONGODB_URI IS not defined in environment variable.")
        process.exit(1)
    }
    try{
        mongoose.connection.on('connected',()=>{
            console.log("MONGODB connected");


        })
        await mongoose.connect(mongodbUri)

    }catch(error){
        console.error("Failed to connect to MongoDB:", error?.message || error);
        process.exit(1);

    }
}