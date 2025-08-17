import mongoose from "mongoose";

export async function connectDB(url: string) {
    try {
        await mongoose.connect(url);
        console.log("Connected to database");
    } catch (error) {
        console.error("Database error:", error);
    }
};