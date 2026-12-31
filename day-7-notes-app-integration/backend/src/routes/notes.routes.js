const express = require("express")
 



const {getAllNotesController, createNotesController ,getOneNotebyId,updateNoteById,updateNoteByIdUsing_patch,deleteNoteById} = require("../controllers/notes.controller")

const router = express.Router()

// making one route

// CREATE
router.post("/create",createNotesController)

//READ
router.get("/find",getAllNotesController)

//READ ONE 
router.get("/:id",getOneNotebyId)

//UPDATE VIA put


router.put("/:id",updateNoteById) // in put whole body is accepted 

//UPDATE VIA PATCH
router.patch("/:id",updateNoteByIdUsing_patch)


//DELETE

router.delete("/:id",deleteNoteById)



module.exports = router