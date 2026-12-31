// const dotenv = require("dotenv")
// dotenv.config();
// can make nabove 2 line short like below 

require("dotenv").config()


const app = require("./src/app.js")

const port = process.env.port

app.listen(port,()=>{
    console.log(`server is listening on port ${port}`)
})