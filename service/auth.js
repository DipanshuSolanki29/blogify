const jwt=require("jsonwebtoken")
const signature = process.env.JWT_SECRET;
 
function setToken(User){
    const payload={
        _id:User._id,
        firstname:User.firstname,
        email: User.email,
        role: User.role,
        profileImageurl:User.profileImageURL
    }
    console.log("token generated")
    return jwt.sign(payload,signature);
}

function getUser(token){
    if(!token) return null
    try{
        return jwt.verify(token,signature)
    }catch(err){
        return null
    }
}

module.exports={
    setToken,getUser
}

