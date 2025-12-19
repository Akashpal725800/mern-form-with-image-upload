const mongoose=require('mongoose')

const Userdata=new mongoose.Schema({
    User_Name:{type:String,required:true},
    Password:{type:String,required:true}
})
module.exports=mongoose.model('userdata',Userdata,'userdatas')