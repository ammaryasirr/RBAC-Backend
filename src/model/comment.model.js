const mongoose = require('mongoose')

const commentSchema = new mongoose.Schema({

    post: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'post',
        required: true
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'user',
        required: true
    },
    text: {
        type: String,
        required: true,
        trim: true,
        maxLength: 1000

    }
},
    {
        timestamps: true
    }
);
commentSchema.index({ post: 1, createdAt: -1 })

const commentModel = mongoose.Schema('comment', commentSchema);

module.exports= commentModel