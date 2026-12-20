const express = require('express')
const router = express.Router()
const Issue = require('../models/Issue')

// GET all issues
router.get('/', async (req, res) => {
    try {
    const issues = await Issue.find().populate('assignee', 'name email')
        res.status(200).json(issues)
    } catch (error) {
        res.status(500).json({
            message: 'Failed to fetch issues',
            error: error.message
        })
    }
})

router.post('/',async (req,res)=>{

    const savedIssue = await Issue.create({
        title: req.body.title,
        description: req.body.description,
        priority: req.body.priority,
        status: req.body.status,
        assignee: req.body.assignee
    })

    // await savedIssue.populate('assignee', 'name email')

    res.status(201).json({
        message: 'Issue created successfully',
        issue: savedIssue
    })
})

router.put('/:id',async (req,res)=>{
    const updatedIssue = await Issue.findByIdAndUpdate(
        req.params.id,{
            title: req.body.title,
            description: req.body.description,
            priority: req.body.priority,
            status: req.body.status,
            assignee: req.body.assignee
        },
        {
            returnDocument: 'after',
            runValidators: true
        }
    )

    await updatedIssue.populate('assignee', 'name email')
    
    res.status(200).json({
        message: 'Issue updated successfully',
        issue: updatedIssue
    })
})


// DELETE - Delete an existing issue
router.delete('/:id', async (req, res) => {

    const deletedIssue = await Issue.findByIdAndDelete(req.params.id)

    if (!deletedIssue) {
        return res.status(404).json({
            message: 'Issue not found'
        })
    }

    res.status(200).json({
        message: 'Issue deleted successfully',
        issue: deletedIssue
    })
})


module.exports = router

// const issues = await Issue.find().populate('assignee', 'name email')

// What does populate() do?

// Instead of returning:
// assignee: "6b255f07d503f51bbaaf8534"


// It returns:
// assignee: {
//     _id: "6b255f07d503f51bbaaf8534",
//     name: "Dhruv",
//     email: "dhruv@example.com"
// }