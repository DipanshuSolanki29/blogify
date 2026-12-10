const {Schema,model}=require("mongoose")
const { createHmac, randomBytes } = require('crypto');
const {setToken,getToken}=require('../service/auth')
const userSchema= new Schema({
    firstname:{
        type: String,
        required: true
    },
    lastname: {
        type:String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password:{
        type: String,
        required: true
    },
    profileImageURL:{
        type:String,
        default:"/images/default.png"
    },
    salt:{
        type: String,
        required: true
    },
    roles:{
        type: String,
        enum: ["USER","ADMIN"],
        default: "USER"
    }
},{timestamps: true})

userSchema.pre("validate",function (next){
    const user= this;
    const salt=randomBytes(16).toString('hex')
    const haspassword=createHmac('sha256',salt).update(user.password).digest("hex");
    user.salt=salt
    user.password=haspassword
    return next
    
})
userSchema.static('matchPasswordandgenerateToken',async function(email,password){
    const user=await this.findOne({email})
    if(!user){
        console.log('error in finding the user')
        throw new Error("user not found")
    }
    console.log(user)
    const usersalt=user.salt
    const userhaspassword=user.password
    const enteredhaspassword=createHmac('sha256',usersalt).update(password).digest('hex')
    if(userhaspassword!=enteredhaspassword){
        console.log('error in matching password')
        throw new Error("incorrect password")
    }
    console.log('no error')
    const token=setToken(user)
    return token
})

const User= model('user',userSchema)
module.exports=User;