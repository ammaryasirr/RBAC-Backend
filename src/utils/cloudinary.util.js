const cloudinary = require('../config/cloudinary')


const uploadToCloudinary = (fileBuffer, options ={}) =>{
     return new Promise ((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(options, (error, result) =>{
            if(error) return reject(error);
            resolve({url : result.secure_url, publicId: result.public_id})
        })
        stream.end(fileBuffer);
     })
}


const deleteFromCloudinary = async (publicId) =>{
    if(!publicId) return null;
    return cloudinary.uploader.destroy(publicId)
}

module.exports = {uploadToCloudinary, deleteFromCloudinary}