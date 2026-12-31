const cloudinary = require('../config/cloudinary')


const uploadToCloudinary = (fileBuffer, options ={}) =>{
     return new Promise ((resolve, reject) => {
        const stram = cloudinary.uploader.upload_stream(options, (error, result) =>{
            if(error) return reject(error);
            resolve({url : result.secure_url, publicId: result.public_id})
        })
        stream.end(fileBuffer);
     })
}


// const deleteFromCloudinary 