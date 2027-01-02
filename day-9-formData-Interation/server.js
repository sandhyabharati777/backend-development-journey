require("dotenv").config()

const app = require("./src/app.js")

let port = process.env.port

app.listen(port,()=>{
    console.log(`server is running on port ${port}`)

})
