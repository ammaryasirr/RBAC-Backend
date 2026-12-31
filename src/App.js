const express = require('express')
const cors = require('cors')
const authRoutes = require('./routes/auth.routes');
const postRoutes = require('./routes/post.routes');


const app = express()
app.use(cors())
app.use(express.json()); 
app.use(express.urlencoded({
    extended : true
}));

app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/posts', postRoutes)


app.get('/api/v1/health', (req, res)=>{
    res.status(200).json({
        success: true,
        message: "Server is Running Smoothly",
        timestamp: new Date().toString()
    })
});


app.use((req, res)=>{
    res.status(404).json({
        success: false,
        message: `Routes is Not Found ${req.originalUrl}`
    })
})

app.use((err, req, res, next) =>{
    const statusCode = err.statusCode || 500
    res.status(statusCode).json({
        success: false,
        message: err.message || "Internal Server Error"
    })
})

module.exports = app

