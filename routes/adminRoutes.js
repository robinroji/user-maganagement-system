const express = require('express')
const admin_route = express()
const adminController = require('../controller/adminController')
const auth = require('../middleware/adminAuth')

admin_route.set('view engine','ejs')
admin_route.set('views','./views/admin')

admin_route.get('/',auth.isLogout,adminController.login)
admin_route.get('/login',auth.isLogout,adminController.login)
admin_route.post('/login',adminController.postLogin)

admin_route.get('/home',adminController.home)
admin_route.get('/dashbord',adminController.dashbord)
admin_route.get('/logout',auth.isLogin,adminController.logout)

admin_route.get('/new-user',auth.isLogin,adminController.newUser)
admin_route.post('/new-user',adminController.postNewUser)

admin_route.get('/edituser',auth.isLogin,adminController.getEdituser)
admin_route.post('/postEdituser',adminController.editUser)

admin_route.post('/delete',adminController.admin_delete)

module.exports=admin_route 



