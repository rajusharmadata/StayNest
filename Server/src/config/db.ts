// mongodb connection
import mongoose from "mongoose";
import config from "./_Config";
const connectDB = async () => {
    try {
        await mongoose.connect(config.MONGODB_URL);
        console.log("MongoDB connected successfully");
    }   
    catch (error) {
        // Keep serving / and /api/health; data routes need MongoDB configured.
        console.error("MongoDB connection failed:", error instanceof Error ? error.message : error);
    }
};
export default connectDB;