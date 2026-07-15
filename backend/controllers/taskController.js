const Task = require("../models/Task");

// Get All Tasks
const getTasks = async (req, res) => {
    try {
        const tasks = await Task.find({
    user: req.user.id
         });
        res.status(200).json(tasks);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Create Task
const createTask = async (req, res) => {
    try {
        const { title, description, status } = req.body;

        const task = await Task.create({
    title,
    description,
    status,
    user: req.user.id
});

        res.status(201).json({
            message: "Task Created Successfully",
            task
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Update Task
const updateTask = async (req, res) => {
    try {

        const task = await Task.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        if (!task) {
            return res.status(404).json({
                message: "Task Not Found"
            });
        }

        res.json({
            message: "Task Updated Successfully",
            task
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Delete Task
const deleteTask = async (req, res) => {
    try {

        const task = await Task.findByIdAndDelete(req.params.id);

        if (!task) {
            return res.status(404).json({
                message: "Task Not Found"
            });
        }

        res.json({
            message: "Task Deleted Successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

module.exports = {
    getTasks,
    createTask,
    updateTask,
    deleteTask
};