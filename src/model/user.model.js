const mongoose = require('mongoose');
const bcrypt = require('bcryptjs')
const { ROLES } = require('../config/roles');

const userSchema = new mongoose.Schema({

    name: {
        type: String,
        required: [true, "Name is required"],
        trim: true,
        minlength: [2, 'Name should be Atleast 2 Letter'],
        maxlength: [15, 'Name Cannot exceed 15 Letter'],
    },
    penName: {
        type: String,
        default: null
    },
    email: {
        type: String,
        unique: true,
        trim: true,
        required: [true, " Email is Require"],
        match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email'],
        lowercase: true,
    },
    password: {
        type: String,
        required: [true, "Password is Required"],
        minlength: [6, 'Password must be at least 6 characters'],
        select: false
    },
    role: {
        type: String,
        enum: Object.values(ROLES),
        default: ROLES.USER
    },
    bio: {
        type: String,
        maxlength: [200, "Bio cannot exceed 200 words"],
        default: null
    },
    phoneNumber: {
        type: String, 
        default: null
    },
    isActive: {
        type: Boolean,
        default: true,
    },
    avatar: {
        url: { type: String, default: null },
        publicId: { type: String, default: null },
    },
    isVerified: {
        type: Boolean,
        default: false,
    },
    lastLoginAt: {
        type: Date,
        default: null,
    },

},
    {
        timestamps: true
    }
);

userSchema.pre('save', async function () {
    if (!this.isModified('password')) return;
    this.password = await bcrypt.hash(this.password, 10)
})


userSchema.methods.comparePassword = async function (enterPassword) {
    return bcrypt.compare(enterPassword, this.password)
}

userSchema.methods.toJSON = function () {
    const user = this.toObject()
    delete user.password;
    delete user.__v;
    return user;
}

const userModel = mongoose.model('User', userSchema);

module.exports = userModel;
