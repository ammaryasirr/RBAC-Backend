const post = require('../model/post.model')

const cloudinary = require('../config/cloudinary')
const { uploadToCloudinary } = require('../utils/cloudinary.util')


const createPost = async (data, authorId, files = []) => {

    let images = [];

    if (files.length > 0) {
        images = await Promise.all(
            files.map((file) => {
                uploadToCloudinary(file.buffer, { folder: 'storystack/posts' })
            })
        )

    }

    return post.create({
        title: data.title,
        content: data.content || null,
        status: data.status || 'draft',
        author: authorId,
        images
    })
}


module.exports = { createPost }