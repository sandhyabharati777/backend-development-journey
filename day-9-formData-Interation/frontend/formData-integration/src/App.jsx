import {useState} from 'react'
import axios from 'axios'
const App = ()=>{

  const [formValues,setFormValues] = useState({
    name :"",
    email:"",
    images:""
  })

  const handleChange =(e)=>{ //[] square bracket tells JavaScript:

// -- First evaluate the variable name, then use its value as the property name.



const {name , type , value , files } = e.target
    setFormValues((prev)=>({...prev ,[name]: type === "file" ? files : value 
}))



  }

  const handleSubmit = async (e)=>{
    e.preventDefault()

    const formData = new FormData(e.target)
    // const data = Object.fromEntries(formData.entries()) 
    // console.log(data)
    // console.log(formData.get("email"))

    //now api call to send formData to backend 

    const res = await axios.post("http://localhost:3000/user/create",formData)
    console.log(res.data)

    






    // console.log(formValues)


    









    setFormValues({
      name :"",
      email:"",
      images:""


    })



  }



  return(

    <div className = " flex flex-col h-screen bg-white  justify-center items-center ">
      
      <form 
      onSubmit = {handleSubmit}
      className = "flex flex-col justify-between border m-8 border-gray-500 w-[30%] h-[40%] rounded-xl p-4">
        <input

        name = "name"
        value = {formValues.name}

        

        onChange = {handleChange}
        className = "p-2 border rounded" type = "text" placeholder = "Enter your name">

        </input>
        
        

        <input
        name = "email"
        value = {formValues.email}
        
        

       

        
        
        


        onChange = {handleChange}
        className = "p-2 border rounded" type = "email" placeholder = "Enter your email">

        </input>

        
        
        <input 

        name = "images"  
        // value = {formValues.images} have to remove this line if multiple files want to select

        onChange = {handleChange}
        className = "p-2 border rounded" type = "file" placeholder = "upload your profile pic" multiple>

        </input>

        {/* <input type = "submit"></input>  , if we use input then we have to manually mention type submit */}
         {/* button has by default type is submit so no need to manually add */}
       
        
        <button className = "p-2 bg-blue-600 text-white cursor-pointer">submit</button>

      </form>
    </div>




  )
}
export default App;