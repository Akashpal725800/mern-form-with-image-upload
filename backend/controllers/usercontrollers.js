const userdata=require('../model/usermodel.js')

exports.createuserdata=async (req,res)=>{
    try {
        const{User_Name,Password}=req.body
        if(!User_Name || !Password)
        {
            return res.status(404).json({message:'All field is required'})
        }

        const createuser=await userdata.create(req.body)
        res.status(201).json({message:"User data is created successfull ",
            status:true,
            data:createuser
        })   
    } catch (error) {
        res.status(200).json({message:'create userdata error',error})
    }
}

const createimage = require('../model/imagemodel.js');

exports.createimages = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                message: "File is not provided"
            });
        }

        const images = await createimage.create({
            filename: req.file.filename,
            path: req.file.path
        });

        return res.status(201).json({
            message: 'Image successfully uploaded',
            status: true,
            data: images
        });

    } catch (error) {
        return res.status(500).json({
            message: 'Image upload error',
            error
        });
    }
};
