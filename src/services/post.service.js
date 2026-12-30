const post = require('../model/post.model')

const cloudinary = require('../config/cloudinary')

const uploadToCloudinary = (fileBuffer) => {
    return new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
            { folder: 'storystack/posts' },
            (error, result) => {
                if (error) return reject(error);
                resolve({ url: result.secure_url, publicId: result.public_id })
            }
        )
        stream.end(fileBuffer)
    })
}
const createpost = async (data, authorId, files = []) => {

    let images = [];

    if(files.length > 0){
        images = await Promise.all(
            files.map((file)=> uploadToCloudinary(file.buffer))
        )
    }

    return post.create({
        title: data.title,
        content: data.content || null,
        status:data.status || 'draft',
        author: authorId,
        images
    })

}


module.exports = {createpost}