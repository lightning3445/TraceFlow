const mongoose = require('mongoose')

const employeeSchema = new mongoose.Schema(
    {
        name:{
            type: String,
            required: true,
            trim: true
        },
        email:{
            type: String,
            require: true,
            unique: true,
            lowercase: true
        },
        password: {
            type: String,
            required: true
        },
    },
    {
        timestamps: true
    }
)

const Employee = mongoose.model('Employee', employeeSchema)

module.exports = Employee