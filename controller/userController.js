const User = require('../model/userModel')
const bcrypt = require('bcrypt')
const { name } = require('ejs')
// const nodemailer = require('nodemailer')

// //**nodemailer
// const sendVerifymail = async (name,email,id)=>{
//     try {
//         console.log(`the verification email is ${email} and name is${name}`)
          
// const transporter = nodemailer.createTransport({
//     host:'smtp.gmail.com',
//     port:587 ,       
//     secure:false ,    
//     requireTLS:true,
//     auth:{
//         user:'robinrojimathew14@gmail.com',
//         pass:'smrb iqje mylc qosz'
//     }
// })



// let mailOptions ={
//     from:'robinrojimathew14@gmail.com',
//     to: email,
//     subject:'testing purpose',
//     html:'<h1>Hi there ,welcomt to the verificaiton </h1>'
// }

// transporter.sendMail(mailOptions,(error,info)=>{
//     if(error){
//         console.log('its error',error)
//     }else{
//         console.log('email send',info.response)
//     }
// })

//     } catch (error) {
//         console.log(error.message)
        
//     }


// }


//*password hash
const securePassword = async(password)=>{
    try {
        const spass = await bcrypt.hash(password,10)
        return spass
        
    } catch (error) {
        console.log(error.message)
    }
}

const loadRegister = async(req,res)=>{
    
    
    try {
    res.render("registration",{message:null});
    } catch (error) {
        console.log(error.message)
    }

}

const postRegister = async(req,res)=>{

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
       return res.render('registration',{message:'Email alredy exist'})
    }

        const userData = await user.save()

        if(userData){
            // sendVerifymail(req.body.name,req.body.email,userData._id)
            res.render('registration',{message:` dear ${userData.name} your registration completeed successfully`})
            console.log('succesfully created')
        }else{
            res.render('registration',{message:'your registration failed'})
        }
    } catch(error){
        console.log('error in registration',error.message)
    }
}

const loadLogin = (req,res)=>{
    res.render('login',{message:null})
}

//*** POst login */
const postLogin =async (req,res)=>{

    try {
        const email = req.body.email;
        const password = req.body.password;

        const logedUser = await User.findOne({email:email})
        if(logedUser){
            const bcryptPass = await  bcrypt.compare(password,logedUser.password)
            if(bcryptPass){
                req.session.user_id = logedUser._id
                res.redirect('/home')
                console.log('rendered home')
            }else{
                res.render('login',{message:'your credential is mismatching'})
                console.log('the pass is wrong')
            }
        }else{
            res.render('login',{message:'enter a registered email'})
            console.log('the loged user is false',logedUser)
        }
    } catch (error) { 
        console.log(error.message)
        
    }
}

//***HOme */

const loadHome = async (req,res)=>{
    try {
        const userData = await User.findOne({_id:req.session.user_id})
        
        console.log('the user is ',userData)
        res.render('home',{user:userData})
    } catch (error) {
        console.log(error.message)
    }
}


//*** Logout  */
const logout= (req,res)=>{
    try {
        req.session.destroy()
        res.redirect('/login')
    } catch (error) {
        console.log(error.message)
    }
   
}

module.exports={
    loadRegister,
    postRegister,
    loadLogin,
    postLogin,
    loadHome,
    logout
}
