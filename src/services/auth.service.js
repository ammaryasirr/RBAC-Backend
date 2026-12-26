const User = require('../model/user.model')
const {generateToken} = require('../utils/jwt')

const registerUser = async ({name, email, password}) =>{
    const existEmail = await User.findOne({email});
    if(existEmail){
        const error = new Error('Email is Already Exist')
        error.statusCode = 400;
        throw error;
    }

    const user = await User.create({name, email, password, role:'user'})
    const token = await generateToken(user._id, user.role)
    return {user, token}
}

const loginUser = async ({email, password})=>{
    if(!email  || !password){
        const error = new Error("Email and Password is Require")
        error.statusCode = 400;
        throw error;
    }

    const user = await User.findOne({email}).select("+password")
    if(!user || !(await user.comparePassword(password))){
        const error = new Error('Invalid email or password');
        error.statusCode = 401;
        throw error;
    }

    if(!user.isActive){
        const error = new Error("Your account has been suspended");
        error.statusCode = 403;
        throw error;
    }

    user.lastLogin = new Date();
    await user.save({validateBeforeSave: false})
    const token = await generateToken(user._id, user.role);
    return {user, token}

}

module.exports = {registerUser, loginUser}