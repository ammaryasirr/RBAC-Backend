const mongoose = require('mongoose')

const postSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true
    },
    author: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user",
        required: true
    },
    content: {
        type: String,
        default: null
    },
    images: {
        type: [
            {
                url: {
                    type: String,
                    required: true
                },
                publicId: {
                    type: String,
                    required: true
                }
            }
        ],
        default: []
    },
    likeCount: {
        type: Number,
        default: 0,
        min: 0
    },
    saveCount: {
        type: Number,
        default: 0,
        min: 0
    },
    commentCount: {
        type: Number,
        default: 0,
        min: 0
    },
    status: {
        type: String,
        enum: ['draft', 'published'],
        default: 'draft',
    },
    publishedAt: {
        type: Date,
        default: null
    }

}, {
    timestamps: true
}
);

postSchema.pre('save', function (next) {
    if (!this.isModified('status') && this.status === 'published' && !this.publishedAt) {
        this.publishedAt = new Date()
    }
    next()
});
postSchema.index({ author: 1, createdAt: -1 });
postSchema.index({ status: 1, publishedAt: -1 });

const postModel = mongoose.model('post', postSchema)

module.exports = postModel