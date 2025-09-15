const mongoose = require('mongoose')
const userRoute = require('./routes/userRoutes')
const adminRoute = require('./routes/adminRoutes')
mongoose.connect('mongodb://127.0.0.1:27017/userMangagementS')
const config = require('./config/config')
const session = require('express-session')


const express = require('express')
const app = express()



app.use(express.urlencoded({ extended: true }));
app.use(express.json());



app.use(session(
    {secret:config.myKey|| 'mysessionSEcret',
    resave:false,
    saveUninitialized:true
        
    }))



app.use('/',userRoute)
app.use('/admin',adminRoute)

app.listen(3000,()=>{
    console.log('server is running on the port 3000')
})