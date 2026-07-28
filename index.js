const express = require("express")
const fs = require("fs")

const app = express()
app.set("view engine", "ejs")

app.get("/", function(req,res){
    fs.readdir("./files/", function(err, files){
        res.render("index", {files: files})
    })
})


app.listen(3000, ()=>{
    console.log("server is running on port 3000")
})