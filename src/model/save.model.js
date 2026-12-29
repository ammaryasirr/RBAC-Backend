const mongoose = require('mongoose')

const saveSchema = new mongoose.Schema({
    post: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "post",
        required: true
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user",
        required: true
    }
}, {
    timestamps: true
}
);

saveSchema.index({ post: 1, user: 1 }, { unique: true })
saveSchema.index({ user: 1, createAt: -1 })

const saveModel = mongoose.model("Save", saveSchema)

module.exports = saveModel;