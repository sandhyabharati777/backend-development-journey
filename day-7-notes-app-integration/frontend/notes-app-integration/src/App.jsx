import { useState,useEffect } from "react";
import axios from 'axios' //'axios' this means actual package that i have installed , and axios is name that i choose to access that library , i can keep any name 

import {NoteCard} from "./components/NoteCards.jsx"
const App = ()=>{
    const[formValues ,setFormValues]= useState({
        title:"", // don't give space space means typed something
        description:""
    })

    const [allNotes,setAllNotes] = useState([])
    const[updateNoteId , setUpdateNoteId] = useState(null)

    const handleChange = (e)=>{ 
        setFormValues((prev)=>({...prev,[e.target.name] : e.target.value}))
                

    } 
   

    const handleSubmit = async(e)=>{
        e.preventDefault()
        // console.log(formValues)

        // now i have form data now i can make api call to send this data to backend (server), use axios
        // response return us promise so we use await to wait and get data directly
        // because id we want 
       if(updateNoteId){
        // logic to update
       let res = await axios.put(`http://localhost:3000/notes/${updateNoteId}`,formValues)
        // console.log(res)

        setUpdateNoteId(null)







       }else{
        //logic to add

        let res = await axios.post("http://localhost:3000/notes/create",formValues)
        console.log(res)

       }

        


        // now i want all data from backend (backend from database)

        setFormValues({
            title:"",
            description:""
        })
        getAllNotes()
    }


    const getAllNotes = async()=>{
            try{
                let res = await axios.get("http://localhost:3000/notes/find")
                console.log(res)

                setAllNotes(res.data.data)

            }catch(error){
                console.log("error while fetching allNotes",error)

            }
        }

       useEffect(()=>{
        getAllNotes()
       


       },[])

       const deleteNote = async(id)=>{
       

        await axios.delete(`http://localhost:3000/notes/${id}`)
        getAllNotes()





       }
    const noteForUpdate = (note)=>{
        // console.log(note)
        setFormValues({
            title:note.title,
            description:note.description
        })

        setUpdateNoteId(note._id)

       


    }



    return(
        <div className = "h-screen p-6 bg-white" >
            <h1 className = "text-3xl font-semibold">NOTES APP</h1>

            
            <form
            onSubmit = {handleSubmit}

             className = "flex flex-col gap-8 m-6 items-center border border-gray-400 w-200 rounded-xl p-4 ">
                {/* input is a field where users can enter information */}
                {/* input is inline element */}

                {/* if not want to give border color explicitly just write border */}

                <input
                required
                 name = "title"
                 

                 type = "text " className = "border rounded p-4 " placeholder="Title" 

                onChange = {handleChange}
                value = {formValues.title} // doubt in this line 
                
                ></input>
                <input 
                required
                minLength = {20}
                name = "description"

                
                onChange = {handleChange}
                value = {formValues.description}
                
                type = "text" className = "border rounded p-4 " placeholder = "Description"></input>
                <button className = "bg-blue-600  text-white border  rounded-xl p-4 w-56 cursor-pointer">{updateNoteId ? "update": "Add Note"}</button>


            </form>
            <div className = "flex gap-4">
                {
                    allNotes.map((val)=>{
                        return(
                            
                            <NoteCard key = {val._id} note = {val}  deleteNote = {deleteNote} noteForUpdate = {noteForUpdate} />
                        
                        )
                       
                    })
                }

            </div>
            
            
        </div>
    )
}

export default App;