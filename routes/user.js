const {Router}=require('express')
const router=Router();
const User=require('../models/user.js')
const Blog=require("../models/blog.js")
const {setToken,getUser}=require("../service/auth")
router.get('/signup',(req,res,next)=>{
    return res.render('signuppage')
})
router.get('/login',(req,res,next)=>{
    return res.render('loginpage')
})
router.post('/signup',async(req,res,next)=>{
    const {firstname,lastname,email,password}=req.body
    const user=await  User.create({
        firstname,
        lastname,
        email,
        password
    })
    const token=setToken(user)
    return res.cookie('Token',token).redirect("/")
})
router.post("/login",async (req,res,next)=>{
    const{email,password}=req.body
    try{
        const token= await User.matchPasswordandgenerateToken(email,password)
        console.log(token)
        console.log('try block')
        res.cookie("Token",token).redirect('/')
    }catch(error){
        console.log(error)
        return res.render('loginpage',{
            error:'Invalid password or email'
        })
    }
})
router.get("/logout",async(req,res,next)=>{
   return res.clearCookie('Token').redirect("/")
})

module.exports= router
