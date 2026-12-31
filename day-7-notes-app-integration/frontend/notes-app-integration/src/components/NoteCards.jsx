export const NoteCard = ({note,deleteNote,noteForUpdate})=>{

    return(
        <div className = "flex flex-col w-[30%] border border-black rounded-xl p-4 gap-2">
            <h1>{note.title}</h1>{/* h1 tag used because heading */}
            <p className = "text-xs">{note.description.length > 20 ? note.description.substring(0,20) : note.description}</p>    {/*p tag used because paragraph */}

            <div className = "flex justify-between">
                <button
                onClick = {()=>noteForUpdate(note)}

              
                
                

                
                className = "bg-yellow-600 p-2 text-white rounded cursor-pointer">Update</button>
                

                <button 
                onClick = {()=>deleteNote(note._id)}
                className = "bg-red-500 p-2 text-white rounded cursor-pointer">Delete</button>

            </div>
           

        </div>
    )

}



