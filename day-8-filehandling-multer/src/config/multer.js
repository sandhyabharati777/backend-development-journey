const multer = require("multer");


// this is disk storage , no chunks here beacuse file from one folder of local machine to another folder .....just copy paste hua h aur kuch nhi hua h so no in chunks 
const storageForLocal = multer.diskStorage({     
    destination: (req,file,cb)=>{
        cb(null,"uploads/");
    },

    filename: (req,file,cb)=>{
        cb(null,Date.now() +"-"+ file.originalname); // used Date.now() to make filename unique 
    }


});

// memoryStorage // to upload on server // in chunks // that chunks goes to server

const storageForServer = multer.memoryStorage()






// i will keep multer functionality inside upload , inside that we have to multer which storage we want to use whether disk or memory

// const upload = multer({storage:storage}) // key value is same so can just write key 
 const upload = multer({storage:storageForLocal}) ;// inside upload all functionality of multer has come 

 module.exports = upload;