// inside it all operation will be written except listen
const express = require("express")
const app = express()
const connectDB = require("./config/db")




//api call
app.get("/",(req , res)=>{
    res.send("done")

 })
 
 connectDB();
 module.exports = app














