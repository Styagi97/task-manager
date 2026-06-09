const mongoose = require("mongoose");

/**
 * Connects application to MongoDB Atlas database
 * Uses MONGO_URI from environment variables
 */
const connectDB = async() => {
    try {
          // Establish connection with MongoDB
        await mongoose.connect(process.env.MONGO_URI);

        console.log("MnogoDB Connected");
        
    }catch(error){
           // If connection fails, show error and stop server

        console.error("MongoDB Connection Error:",error.message);
        process.exit(1);
    }
};

module.exports = connectDB;