const http = require("http")
const express = require("express")
const app = express()
app.use((req,res,next) =>{
    console.log("this is first middleware")
    next()
   
})
app.get("/welcome/:username", (req,res,next)=>{
  namee = req.params.username
  role = req.query.role
  console.log("multiple routing")

    res.send(`<h1> The name is ${namee} -${role}</h1>`)

})

const server = http.createServer(app)
server.listen(3000)

