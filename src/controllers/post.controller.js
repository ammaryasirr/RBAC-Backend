const postService = require('../services/post.service')


const createPostController = async (req, res, next) => {
try {
    const post = await postService.createpost(req.body, req.user._id, req.files);
    res.status(201).json({ success: true, post });
  } catch (error) {
    next(error);
  }
}

module.exports = createPostController

