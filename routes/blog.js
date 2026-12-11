const {Router}=require('express')
const router=Router();
const multer= require('multer')
const path=require('path')
const blog=require('../models/blog')
const storage=require('../config/storage')
const comment=require("../models/comment")

// const storage = multer.diskStorage({
//   destination: function (req, file, cb) {
//     cb(null, path.resolve(`./publicimage/uploads`))
//   },
//   filename: function (req, file, cb) {
//         const filename=`${Date.now()}-${file.originalname}`
//       cb(null,filename)
//     }
//   }
// )

const upload = multer({ storage: storage, limits:{
    fileSize: 5*1024*1024
} })


router.get("/add-new",(req,res,next)=>{
    return res.render('addBlog',
        {user: req.user}
    )
})

router.post('/add-new', upload.single("coverImage"), async (req, res, next) => {
    try {
        const { title, body } = req.body;

        if (!req.file) {
            return res.status(400).send("Please select a cover image");
        }

        const newblog = await blog.create({
            title,
            body,
            coverImageURL: req.file.path,
            createdBy: req.user._id
        });

        return res.redirect(`/blog/${newblog._id}`);

    } catch (error) {
        next(error);
    }
});

router.post('/comment/:blog_id',async(req,res)=>{
    const {newcomment}=req.body
    const Comment= comment.create({
        comment: newcomment,
        createdBy: req.user._id,
        blogId:req.params.blog_id
    })
    return res.redirect(`/blog/${req.params.blog_id}`)
})

router.get('/:id',async(req,res)=>{
    const Blog=await blog.findById(req.params.id).populate('createdBy')
    const Comment=await comment.find({blogId:req.params.id}).populate('createdBy')
    return res.render('blog',{
        user: req.user,
        blog: Blog,
        comments: Comment
    })
})


module.exports= router
