const jwt = require('jsonwebtoken')
const User = require('../model/user.model');

const protect = async  (req, res, next) => {
    try{
        const authHeader = req.headers.authorization;

        if(!authHeader || !authHeader.startsWith('Bearer ')){
            return res.status(401).json({
                sucsess: false,
                message: "Token Not Provide"
            })
        }

        const token = authHeader.split(' ')[1];
        const decode = jwt.verify(token, process.env.ACCESS_TOKEN)

        const user = await User.findById(decode.id)
        if(!user){
            return res.status(401).json({
                success: false,
                message: "User Not Found"
            })
        }
        req.user = user;
        next();

    }catch(error){
        next(error)
    }
}

module.exports = {protect}