const express = require("express")
const fs = require("fs")

const app = express()
app.set("view engine", "ejs")
app.use(express.json())
app.use(express.urlencoded({extended:true}))


// show available files in ./files
app.get("/", function(req,res){
    fs.readdir("./files/", function(err, files){
        res.render("index", {files: files})
    })
})

//shows file contents in ./files
app.get("/show/:filename", function(req,res){
    fs.readFile(`./files/${req.params.filename}`,function(err, content){
        res.render("show",{filename: req.params.filename, content:content})
    })
})

// creates file and insert content inside file
app.post("/create",function(req,res){
    fs.writeFile(`./files/${req.body.filename.split(' ').join('')}.txt`,req.body.content, function(err){
        res.redirect("/")
    })
})

app.get("/edit/:filename",function(req,res){
    res.render("edit", {filename: req.params.filename})
})


app.post("/edit", function(req, res){
    fs.rename(`./files/${req.body.previous_filename}`,`./files/${req.body.new_filename}`,function(err){
        res.redirect("/")
    })
})


app.listen(3000, ()=>{
    console.log("server is running on port 3000")
})