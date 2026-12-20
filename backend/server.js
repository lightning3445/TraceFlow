const express = require('express')
const cors = require('cors')
require('dotenv').config()
const issueRoutes = require('./routes/issueRoutes')
const connectDB = require('./config/db') // NEW
const app = express()
const employeeRoutes = require('./routes/employeeRoutes')

app.use(cors())
app.use(express.json())
app.use('/api/issues', issueRoutes)
app.use('/api/employees', employeeRoutes)


app.get('/', (req, res) => {
    res.send('TraceFlow Backend API is running!')
})

const PORT = process.env.PORT || 5000

// NEW: Connect database before starting server
const startServer = async () => {
    await connectDB()

    app.listen(PORT, () => {
        console.log(`TraceFlow server running on port ${PORT}`)
    })
}
startServer()
console.log('PORT value:', process.env.PORT)