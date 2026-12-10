require('dotenv').config()
const express = require("express")
const path= require("path")
const mongoose=require('mongoose')
const cookieParser=require("cookie-parser")
const userRouter=require('./routes/user')
const blogRouter=require("./routes/blog")
const blog=require('./models/blog')
const checkforAuthentication=require("./middleware/auth")
const port=process.env.PORT
const URL=process.env.URL
const app=express()

mongoose.connect(URL).then((e)=>{console.log("connected")})
app.use(cookieParser())
app.use(express.urlencoded({extended:false}))
app.use(express.json())
app.use(express.static(path.resolve('./publicimage')))
app.set("view engine","ejs")
app.set("views",path.resolve("./views"))
app.use(checkforAuthentication('Token'))
app.use("/user",userRouter)
app.use("/blog",blogRouter)
app.get("/",async(req,res)=>{
    console.log("get request succcesfull")
    const allBlog = await blog.find({})
    return res.render("homepage",{user: req.user,
        blogs:allBlog
    })
})
app.listen(port,()=>{console.log("server started")})