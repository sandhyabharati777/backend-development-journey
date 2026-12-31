const mongoose = require("mongoose")




const connectDB = async ()=>{
    try{
        await mongoose.connect("mongodb+srv://sandhyabharati875_db_user:abhishek123@database0.m9hkd28.mongodb.net/")
        console.log("mongoDB connected ")

    }
    catch(error){
        console.log("error while connecting db",error)

    }
    
}

module.exports = connectDB;