require('dotenv').config();
const mongoose = require('mongoose')
const User = require('../model/user.model')

const seedAdmin = async () => {
    try {

        await mongoose.connect(process.env.MONGODB_URL)

        const adminEmail = process.env.ADMIN_EMAIL
        const existEmail = await User.findOne({ email: adminEmail })

        if (existEmail) {
            console.log('Admin already exists')
            process.exit(0)
        }
        await User.create({
            name: process.env.ADMIN_NAME,
            email: process.env.ADMIN_EMAIL,
            password: process.env.ADMIN_PASSWORD,
            role: 'admin'
        })
        console.log('Admin created successfully')
        process.exit(0);

    } catch (error) {
        console.error('Error creating admin:', error)
        process.exit(1);
    }
}

seedAdmin()
