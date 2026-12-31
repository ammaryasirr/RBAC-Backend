const User = require('../model/user.model')
const { accessToken, refreshToken } = require('../utils/jwt')
const {ROLES} = require('../config/roles')
const {uploadToCloudinary} = require('../utils/cloudinary.util')

const registerUser = async (data, file = null) => {

    const existEmail = await User.findOne({ email: data.email });

    if (existEmail) {
        const error = new Error('Email is Already Exist')
        error.statusCode = 400;
        throw error;
    }

    let avatar = { url: null, publicId: null }

    if (file) {
        avatar = await uploadToCloudinary(file.buffer, {
            folder: 'storystack/avatars',
            transformation: [{ width: 400, height: 400, crop: 'fill', gravity: 'face' }],
        });
    }


    const user = await User.create({
        name: data.name,
        email: data.email,
        password: data.password,
        avatar,
        role: ROLES.USER

    })
    // const token = await generateToken(user._id, user.role)
    return { user }
}
const registerAuthor = async (data, file = null) => {

    if (!data.name?.trim()) {
        throw new Error("Name is required");
    }

    if (!data.email?.trim()) {
        throw new Error("Email is required");
    }

    if (!data.password || data.password.length < 8) {
        throw new Error("Password must be at least 8 characters");
    }

    if (!data.penName?.trim()) {
        throw new Error("Pen name is required");
    }

    if (!data.phoneNumber?.trim()) {
        throw new Error("Phone number is required");
    }

    if (!data.bio?.trim()) {
        throw new Error("Bio is required");
    }

    const existEmail = await User.findOne({ email: data.email })
    if (existEmail) {
        const error = new Error('Email is Already Exist')
        error.statusCode = 400;
        throw error;
    }

    let avatar = {url: null, publicId: null}
    if(file){
        avatar = await uploadToCloudinary(file.buffer,{
            folder: 'storyStack/author/avatar',
            transformation:[{width:400, height:400, crop: 'fill', gravity: 'face'}]
        })
    }

    const author = await User.create({
        name: data.name,
        email: data.email,
        password: data.password,
        role: ROLES.AUTHOR,
        penName: data.penName,
        phoneNumber: data.phoneNumber,
        bio: data.bio,
        avatar

    })
    return { author };

}

const loginUser = async (data) => {

    if (!data.email || !data.password) {
        const error = new Error("Email and Password is Require")
        error.statusCode = 400;
        throw error;
    }


    const user = await User.findOne({ email: data.email }).select("+password")

    if (user.role !== "user") {
        const error = new Error("Access denied: Please use the Author/Admin login page");
        error.statusCode = 403;
        throw error;
    }


    if (!user || !(await user.comparePassword(data.password))) {
        const error = new Error('Invalid email or password');
        error.statusCode = 401;
        throw error;
    }

    await user.save({ validateBeforeSave: false })

    const AccessToken = await accessToken(user._id, user.role);
    const RefreshToken = await refreshToken(user._id);

    return { user, AccessToken, RefreshToken }

}
const loginAuthor = async (data) => {

    if (!data.email || !data.password) {
        const error = new Error("Email and Password is Require")
        error.statusCode = 400;
        throw error;
    }


    const user = await User.findOne({ email: data.email }).select("+password")
    if (!user || !(await user.comparePassword(data.password))) {
        const error = new Error('Invalid email or password');
        error.statusCode = 401;
        throw error;
    }

    if (user.role !== "author") {
        const error = new Error("Access denied: Please use the User/Admin login page");
        error.statusCode = 403;
        throw error;
    }

    await user.save({ validateBeforeSave: false })

    const AccessToken = await accessToken(user._id, user.role);
    const RefreshToken = await refreshToken(user._id);

    return { user, AccessToken, RefreshToken }
}

const adminLogin = async (data) => {
    if (!data.email || !data.password) {
        const error = new Error("Email and Password is Require")
        error.statusCode = 400;
        throw error;
    }
    const user = await User.findOne({ email: data.email }).select("+password")
    if (!user || !(await user.comparePassword(data.password))) {
        const error = new Error('Invalid email or password');
        error.statusCode = 401;
        throw error;
    }
    if (user.role !== "admin") {
        const error = new Error("Access denied: Please use the User/Author login page");
        error.statusCode = 403;
        throw error;
    }
    const AccessToken = await accessToken(user._id, user.role);
    const RefreshToken = await refreshToken(user._id);
    return { user, AccessToken, RefreshToken }
}

module.exports = {
    registerUser,
    loginUser,
    registerAuthor,
    loginAuthor,
    adminLogin
}