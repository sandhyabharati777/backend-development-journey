const express = require("express")
const cors = require("cors")

const app = express()
const connectDB = require("./config/db.js")
const notesModel = require("./model/notes.model.js")

const createNotesController = require("./controllers/notes.controller.js")
const notesRoute = require("./routes/notes.routes.js")



app.use(cors({
    origin: "http://localhost:5173"

}))
app.use(express.json())
connectDB()

// app.get("/",(req,res)=>{
//     res.send("ok")


// })

app.use("/notes",notesRoute)
app.use("/allNotes",notesRoute)







module.exports = app