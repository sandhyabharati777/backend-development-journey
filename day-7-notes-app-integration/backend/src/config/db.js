const mongoose = require("mongoose")

const connectDB = async()=>{
    try{
        await mongoose.connect(process.env.mongodbconnection_url) // notes-app is database name that we want to create
        console.log("mongodb connected")


    }catch(error){
        console.log("erorr while conneting db", error)
        
    }
}

module.exports = connectDB



