const express = require('express')
const dotenv = require('dotenv').config()
const mongoose = require('mongoose')
const cors = require('cors')
const app = express()
const port = process.env.PORT || 5000
app.use(cors())
app.use(express.json())

mongoose.connect(process.env.MONGO_URL)



app.listen(port, () => {
    console.log(`Server is running on port ${port}`)
})