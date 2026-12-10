const {Schema,model}= require('mongoose')
const commentSchema= new Schema({
    comment:{
        type:String,
        required: true
    },
    createdBy:{
        type:Schema.Types.ObjectId,
        ref:'user'
    },
    blogId:{
        type:Schema.Types.ObjectId,
        ref:'blog'
    }
},{timestamps: true})

const comment= model("comment",commentSchema)
module.exports=comment