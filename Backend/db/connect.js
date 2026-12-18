
import mongoose from "mongoose";
import dns from "node:dns";

const connectDB = async () => {
    try {
        if (!process.env.URI) {
            throw new Error("URI is not defined in environment variables.");
        }

        // Configure DNS before connecting to MongoDB
        dns.setServers(["8.8.8.8", "1.1.1.1"]);

        await mongoose.connect(process.env.URI);

        console.log("MongoDB connected successfully!");
    } catch (error) {
        console.error("MongoDB connection failed:", error);
        throw error;
    }
};

export default connectDB;
