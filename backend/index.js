const express=require('express')
const mongoose=require('mongoose')
const dotenv=require('dotenv')
const cors=require('cors')
const routerdata=require('./routes/useroutes')

dotenv.config()
const app=express()
 app.use(express.json())
 app.use(cors())
//app.use(express.urlencoded({ extended: true }));


app.use('/api/user',routerdata)   



mongoose.connect(process.env.MONGODB_URL)
.then(()=>console.log('Database connected successfull'))
.catch((error)=>console.log('Databse connection error',error))

PORT=process.env.PORT
app.listen(PORT,()=>console.log(`Server is runing on ${PORT}`))
