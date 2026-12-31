
let app = require("./src/app")
const port = 3000
app.listen(port,()=>{ // this internally creates server for us and server start listening on port 3000
    console.log(`server is listening on port ${port}`) // template literal in js 

})

