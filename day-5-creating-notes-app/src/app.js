// i am using express , so i don't need to create server manually

const express = require("express") 

let app = express()  // created application
const notesModel = require("./models/note.model.js")
const connectDB = require("./config/db.js")

// app.get("/",(req,res)=>{
//     res.send("ok got it")


// })

connectDB()

app.use(express.json()) // middleware ,Without it, JSON request data will not be parsed into req.body

app.post("/create",async(req,res)=>{
    let {title,description} = req.body // object destructing

    //now we have to save this data on database , we use create 

    let  newnote = await notesModel.create({
        title,
        description,
    });

    res.send({
        success:true,
        message:"notes created successfully",
        data : newnote,

    })




})





module.exports = app