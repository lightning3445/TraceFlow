
const mongoose = require('mongoose')

const issueSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true
        },

        description: {
            type: String,
            required: true
        },

        priority: {
            type: String,
            enum: ['Low', 'Medium', 'High','Critical'],
            default: 'Medium'
        },

        status: {
            type: String,
            enum: ['Open', 'In Progress', 'Resolved'],
            default: 'Open'
        },

        assignee: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Employee',
            required: true
        }
    },
    {
        timestamps: true
    }
)

const Issue = mongoose.model('Issue', issueSchema)

module.exports = Issue
