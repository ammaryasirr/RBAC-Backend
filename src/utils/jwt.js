const jwt = require('jsonwebtoken')

const accessToken = (userId, role) => {
    return jwt.sign({ id: userId, role }, process.env.ACCESS_TOKEN, {
        expiresIn: "15min"
    })

}
const refreshToken = (userId) =>{
    return jwt.sign({id:userId}, process.env.REFRESH_TOKEN, {
        expiresIn: "7d"
    })
}

module.exports = {accessToken, refreshToken};