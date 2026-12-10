const {setToken,getUser} = require('../service/auth')

function checkforAuthentication(cookieName){
    return (req,res,next)=>{
        const tokenvalue= req.cookies[cookieName]
        if(!tokenvalue){
            return next()
        }
        try{
            const user=getUser(tokenvalue)
            req.user=user
            
        }catch{}
        return next()
    }
}
module.exports= checkforAuthentication