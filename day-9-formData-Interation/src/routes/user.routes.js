
const app = require("../app.js")
const express = require("express")
const router = express.Router()
const createController = require("../controllers/user.controller.js")
const upload = require("../config/multer.config.js")

router.post("/create",upload.array("images"), createController)

module.exports = router 






