const authService = require('../services/auth.service')

const register = async (req, res, next) => {
    try {
        const {user, token} = await authService.registerUser(req.body);
        res.status(201).json({
            success: true,
            message: "User Registered Successful",
            user, token

    })
    } catch (error) {
        next(error)
    }
}

const login = async (req, res, next) =>{
    try{
        const {user, token } = await authService.loginUser(req.body)
        res.status(200).json({
            success:true,
            message:"Login SuccessFul",
            token, user
        })
    }catch(error){
        next(error)
    }
}

const getMe = async (req, res) =>{
    res.status(200).json({
        sucess:true,
        user: req.user
    })
}

module.exports = {register, login, getMe}