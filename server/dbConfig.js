const mongoose = require("mongoose")
const seedDefaultUsers = require("./seedDefaultUsers.js")

const connectDb = async () =>{
    try {
        await mongoose.connect(process.env.MONGO_DB_URL);
        console.log("Connected to DB")
        // Seed default users (admin, user, partner) if they don't exist
        await seedDefaultUsers();
    } catch (err) {
         console.log("Error in DB connection", err)
    }
} 

module.exports = {connectDb}