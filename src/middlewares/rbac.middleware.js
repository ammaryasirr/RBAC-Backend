const authorizedRoles = (...roles) =>{
    return (req, res, next) =>{
        console.log(req.user.role)
        if(!roles.includes(req.user.role)){
            return res.status(403).json({
                success:false,
                message: 'You Are Not Authorized to access this resourse'
            })
        }

        next()
    }
}
module.exports = authorizedRoles