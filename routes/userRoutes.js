const express = require('express')
const userRoute = express()
const session = require('express-session')

const userController = require('../controller/userController')
const auth = require('../middleware/middleware')

userRoute.set('view engine', 'ejs')
userRoute.set('views','./views/user');



userRoute.get('/register',userController.loadRegister)
userRoute.post('/register',userController.postRegister)

userRoute.get('/',auth.isLogout,userController.loadLogin)
userRoute.get('/login',auth.isLogout,userController.loadLogin)
userRoute.post('/login',userController.postLogin)

userRoute.get('/home',auth.isLogin,userController.loadHome)

userRoute.get('/logout',userController.logout)

module.exports = userRoute;
