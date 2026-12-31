const express = require("express")

const app = express()
const connectDB = require("./config/db.js")
const notesModel = require("./model/notes.model.js")

const createNotesController = require("./controllers/notes.controller.js")
const notesRoute = require("./routes/notes.routes.js")




app.use(express.json())
connectDB()

// app.get("/",(req,res)=>{
//     res.send("ok")


// })

app.use("/notes",notesRoute)
app.use("/allNotes",notesRoute)







module.exports = app