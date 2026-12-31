
const express = require("express")
const notesModel = require("../model/notes.model.js")
const app = require("../app.js")



const createNotesController = async(req,res)=>{
    try{
        let {title , description} = req.body

        const  newNote = await notesModel.create({
        title,
        description
        
        })
        return res.status(201).json({
            message:"notes created successfully",
            data:newNote


        })


    }catch(error){
        console.log("error in creation",error)

    }

    

    



}
const getAllNotesController = async(req,res)=>{
    

    try{
        const allNotes = await notesModel.find()

        return res.status(200).json({
            message:"all notes fetched successfully",
            data:allNotes

        })
        

    }catch(error){
        console.log("error while fetching notes", error)



    }
}
const getOneNotebyId = async(req,res)=>{

    try{
        let id = req.params.id ;
        const oneNote = await notesModel.findById(id)
        console.log(`result is:  ${oneNote}`)

        return res.status(200).json({
            message:"one note has been fetched successfully",
            data:oneNote
        })


    }catch(error){
        console.log("error while fetching ",error)

    }

}

const updateNoteById = async(req,res)=>{
    try{
        const id = req.params.id
        const body = req.body //in put whole body is accepted 
        const note = await notesModel.findByIdAndUpdate(id , body ,{new:true})
        

        return res.status(200).json({
            message:"notes has been updated",
            data: note


        })

    }
    catch(error){
        console.log("error while updating",error)

    }
}



const updateSingleFieldById = async(req,res)=>{
    try{
        const id = req.params.id
        const body = req.body //in put whole body is accepted 
        const note = await notesModel.findByIdAndUpdate(id , body ,{new:true})
        

        return res.status(200).json({
            message:"notes has been updated",
            data: note


        })

    }
    catch(error){
        console.log("error while updating",error)

    }
    
    


}




const deleteNoteById = async(req,res)=>{
    try{
        const id = req.params.id
  
        const note = await notesModel.findByIdAndDelete(id)
        

        return res.status(200).json({
            message:"notes has been deleted",
           


        })

    }
    catch(error){
        console.log("error while deleting",error)

    }
    
    



}


const updateNoteByIdUsing_patch = async(req,res)=>{
    try{
        const id = req.params.id
        const body = req.body //in put whole body is accepted 
        const note = await notesModel.findByIdAndUpdate(id , body,{new:true})
        

        return res.status(200).json({
            message:"notes has been updated",
            data: note


        })

    }
    catch(error){
        console.log("error while updating",error)

    }
    
    


}










module.exports = {
    createNotesController,
    getAllNotesController,
    getOneNotebyId,
    updateNoteById,
    updateSingleFieldById,
    updateNoteByIdUsing_patch,
    deleteNoteById


}




