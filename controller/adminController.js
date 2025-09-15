
const User = require('../model/userModel')
const bcrypt = require('bcrypt')
const session = require('express-session')

//**LOgin */
const login =async (req,res)=>{
    try {
       return res.render('login',{message:null})

    } catch (error) {
        console.log(error.message)
         
    }
}

///**** Post login */

const postLogin = async (req,res)=>{
    console.log('enterd into the post login')
    try {
        const email = req.body.email
        const password = req.body.password

const validUser =await User.findOne({email:email})
console.log('the validUser is ',validUser)

if(validUser){
    hashedPass = await bcrypt.compare(password,validUser.password)
    if(hashedPass&&validUser.isAdmin==1){
        console.log('everything is clear')
        req.session.user_id = validUser._id
         res.redirect('/admin/home')
         console.log('pointed to admin home')
    }else{
        console.log('the validUser is wrong')
        res.render('login',{message:'not a valid admin'})
    }

}else{
    res.render('login',{message:'not a valid admin'})
    console.log('not a valid user')
}


    } catch (error) {
        console.log(error.message)
    }
}
//***Home */
const home = async(req,res)=>{
    console.log('entered into the admin home route')
    const userData =await User.findOne({_id:req.session.user_id})
    try {
        res.render('home',{user:userData})
    } catch (error) {
        error.message
    }
}

//***Logout */

const logout = async(req,res)=>{
    try {
        console.log('came to logout')
        req.session.destroy()
        res.redirect('/admin/login')
    } catch (error) {
        console.log(error.message)
        
    }
}
//***Dashbord */
const dashbord =async (req,res)=>{
    try {
        const users = await User.find({isAdmin:0})
        res.render('dashbord',{users:users})

        
    } catch (error) {
        console.log(error.message)
    }
}

//****New user */

const newUser = async(req,res)=>{
    try {
        res.render('addNewUser',{message:null})
        
    } catch (error) {
        console.log(error.message)
        
    }
}
//*** add new user */

const postNewUser = async(req,res)=>{
   
    const sp = await securePassword(req.body.password)
    try{
        
    const user = new User({
    name:req.body.name,
    email:req.body.email,
    password:sp,
    isAdmin:0 
})

    const checkEmail = await User.findOne({email:user.email})

    if(checkEmail){
       return res.render('addNewUser',{message:'Email alredy exist'})
    }

        const userData = await user.save()

        if(userData){
            // sendVerifymail(req.body.name,req.body.email,userData._id)
            res.render('addNewUser',{message:` dear ${userData.name} your registration completeed successfully`})
            console.log('succesfully created')
        }else{
            res.render('addNewUser',{message:'your registration failed'})
        }
    } catch(error){
        console.log('error in registration',error.message)
    }
}


//*password hash
const securePassword = async(password)=>{
    try {
        const spass = await bcrypt.hash(password,10)
        return spass
        
    } catch (error) {
        console.log(error.message)
    }
}


//***** GetEditUser */


const getEdituser = async (req,res)=>{
    try {
        const id = req.query.id  
        const userData =await User.findById({_id:id}) 
        console.log('the dataUser is ',userData) 
        if(userData){
        res.render('editPage',{user:userData})

        }
    } catch (error) {
        error.message
        
    }
}

const editUser = async (req,res)=>{
    try {
        console.log('mass entry',req.body)
        const updatedData = await User.findByIdAndUpdate({_id:req.body._id},{$set:{name:req.body.name,email:req.body.email}})
        res.redirect('/admin/dashbord')
        console.log('entered')

    } catch (error) {
        console.log(error.message)
        
    }
}

//***Admin delete */

const admin_delete = async(req,res)=>{
    console.log('enteerd')
try {
    const userId = req.body.id;
    console.log(userId)
    const user = await User.findByIdAndDelete(userId)
    console.log(user)
    console.log('after the userRoute line')
    res.redirect('/admin/dashbord')
} catch (error) {
    error.message
}
}

module.exports = {
    login,
    postLogin,
    home,
    logout,
    dashbord,
    newUser,
    postNewUser,
    getEdituser,
    editUser,
    admin_delete
}