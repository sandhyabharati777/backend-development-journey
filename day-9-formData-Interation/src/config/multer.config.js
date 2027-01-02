const multer = require("multer")

// declaring storage '

const storage = multer.diskStorage({
    destination: (req,file,cb)=>{
        cb(null,"uploads/")
    },
    filename: (req,file,cb)=>{
        cb(null,Date.now() + "-"+ file.originalname)
    }


})

const upload = multer({storage}) // since key and value both name is same so just written one time storage

module.exports = upload
