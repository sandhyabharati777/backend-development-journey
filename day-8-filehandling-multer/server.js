const app = require("./src/app.js")

const dotenv = require("dotenv")

dotenv.config()





let port = process.env.port

app.listen(port,()=>{

    console.log(`server is listening on port ${port}` )


})


