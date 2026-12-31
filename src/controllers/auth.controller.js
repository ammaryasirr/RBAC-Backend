const authService = require('../services/auth.service')

const controllerRegisterUser = async (req, res, next) => {
    try {
        const { user } = await authService.registerUser(req.body, req.file);
        res.status(201).json({
            success: true,
            message: "User Registered Successful",
            user

        })
        // return user;
    } catch (error) {
        next(error)
    }
}
const controllerRegisterAuthor = async (req, res, next) => {
    try {
        const { author } = await authService.registerAuthor(req.body, req.file);
        res.status(201).json({
            success: true,
            message: "Author Registered Successful",
            author

        })
        // return author;

    } catch (error) {
        next(error)
    }
}

const controllerUserLogin = async (req, res, next) => {
    
    try {
        const { user, AccessToken, RefreshToken } = await authService.loginUser(req.body)
        res.cookie("refreshToken", RefreshToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
            maxAge: 7 * 24 * 60 * 60 * 1000,
            path: "/api/auth"
        });
        res.status(200).json({
            success: true,
            message: "Login SuccessFul",
            user, AccessToken, RefreshToken
        })
    } catch (error) {
        next(error)
    }
}
const controllerAuthorLogin = async (req, res, next) => {
    try {
        const { user, AccessToken, RefreshToken } = await authService.loginAuthor(req.body)
        res.cookie("refreshToken", RefreshToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
            maxAge: 7 * 24 * 60 * 60 * 1000,
            path: "/api/auth"
        });
        res.status(200).json({
            success: true,
            message: "Login SuccessFul",
            user, AccessToken, RefreshToken
        })
    } catch (error) {
        next(error)
    }
}

const controllerAdminLogin = async (req, res, next) => {
    try {
        const { user, AccessToken, RefreshToken } = await authService.adminLogin(req.body)
        res.cookie("refreshToken", RefreshToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
            maxAge: 7 * 24 * 60 * 60 * 1000,
            path: "/api/auth"
        });
        res.status(200).json({
            success: true,
            message: "Login SuccessFul",
            user, AccessToken, RefreshToken
        })
    } catch (error) {
        next(error)
    }
}

const getMe = async (req, res) => {
    res.status(200).json({
        sucess: true,
        user: req.user
    })
}

module.exports = {
    controllerRegisterUser,
    controllerUserLogin,
    controllerAuthorLogin,
    controllerAdminLogin,
    getMe,
    controllerRegisterAuthor
}