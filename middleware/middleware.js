const isLogin =(req,res,next)=>{
    console.log('entered into the middleware')
    
    try {
        if(req.session.user_id){
            console.log('the session in on')
             next()
        }else{
            console.log('else is working')
            res.redirect('/')
        }
       
        
    } catch (error) {
        console.log('error is in middleWare',error.message)
        
    }

}

const isLogout = async (req,res,next)=>{
    try {
        if(req.session.user_id){
            res.redirect('/home')
        }else{
            next()
        }
    } catch (error) {
        console.log(error.message)
    }
}

module.exports={
    isLogin,
    isLogout
}