
// const getFileController = require("../controller/")

const express = require("express")
const router = express.Router() // its not good to write all api inside aap.js , Router helps to organize our routes in different files 

const app = require("../app.js")
const upload = require("../config/multer.js")


router.post("/",upload.single("image"),(req,res)=>{ // so just by writing upload.single("image ") , we receive power to fetch (text + media) form data
    // upload.single("image ") this is middleware 
    
    // single is a method inside multer if want to fetch single image , if multiple image then use array and instaed of key as image use images like below 
    // upload.array("images") // keep in mind key name in data should be images , in case of single key name should be image in data /postman when .....
    try{

        // let body = req.body;
        // console.log(body);
        let file = req.file;
        console.log(file);

        res.status(200).json({
            message:"file received successfully"

        });

    }catch(error){
        return res.status(500).json({
            message:"Internal server error"
        })
        

    }

})

module.exports = router





