require('dotenv').config()
const app = require('./src/App')
const connectDB = require('./src/config/db')
//  connectDB()
const PORT = process.env.PORT || 8000
const startServer = async () => {
    await connectDB()
    app.listen(PORT, () => {
        console.log(`server running in ${process.env.NODE_ENV} mode on http://localhost: ${PORT}`)
    })
}
startServer()
