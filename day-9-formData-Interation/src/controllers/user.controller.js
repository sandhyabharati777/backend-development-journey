

const createController = (req,res)=>{
    console.log("hello")
    console.log(req.body)
    console.log(req.files)
    
    res.send("form has been submitted successfully")
    
    

    
    

}


module.exports = createController 


