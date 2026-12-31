// first we have to create schema and to create schema , we require mongoose

const mongoose = require("mongoose")

const notesSchema = new mongoose.Schema({ // new written beacuse Schema is class and we are making an object of a class 
    title:{
        required:true ,
        type:String,
    },
    description:{
        type:String,
        minlength:10

    }
}) 

// making model of schema ,model is also made using mongoose

const notesModel = mongoose.model('notes',notesSchema)// pass 2 thing inside it modelname and schema 

module.exports = notesModel




