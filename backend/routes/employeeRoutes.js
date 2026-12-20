const express = require('express')
const router = express.Router()
const Employee = require('../models/Employee')

// GET - Fetch all employees
router.get('/', async (req, res) => {
    const employees = await Employee.find()

    res.status(200).json(employees)
})

// POST - Create a new employee
router.post('/', async (req, res) => {

    const savedEmployee = await Employee.create({
        name: req.body.name,
        email: req.body.email,
        password: req.body.password
    })

    res.status(201).json({
        message: 'Employee created successfully',
        employee: savedEmployee
    })
})

// POST - Employee Login
router.post('/login', async (req, res) => {
    const employee = await Employee.findOne({
        email: req.body.email
    })

    if (!employee || employee.password !== req.body.password) {
        return res.status(401).json({
            message: 'Invalid email or password'
        })
    }

    res.status(200).json({
        message: 'Login successful',
        employee: {
            id: employee._id,
            name: employee.name,
            email: employee.email
        }
    })
})

module.exports = router