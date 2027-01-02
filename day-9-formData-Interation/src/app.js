const express = require("express");
const app = express();
const cors = require("cors")

app.use(cors({
    origin:"http://localhost:5173"


}))

const userRoutes = require("./routes/user.routes.js")


app.use(express.json())

app.use("/user",userRoutes)

module.exports = app;

