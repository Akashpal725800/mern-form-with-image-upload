const express = require('express');
const multer=require('multer')
const { createuserdata,createimages } = require('../controllers/usercontrollers'); // Destructure the function

const router =express.Router()
router.post('/data', createuserdata);

const storage=multer.diskStorage({
    destination:(req,file,cb)=>{
        cb(null,'./image')
    },
    filename:(req,file,cb)=>{
        cb(null,Date.now()+"_"+file.originalname)
    }  
})


const uploded=multer({storage,
    fileFilter:(req,file,cb)=>
    {
        if(file.mimetype.startsWith('image/'))
        {
            cb(null,true)
        }
        else{
            cb(new Error('only image are allow'))
        }
    }
})

router.post('/image',uploded.single('image'),createimages)

module.exports = router;
