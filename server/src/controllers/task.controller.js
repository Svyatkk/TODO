const authService = require('../services/auth.service');
const taskService = require('../services/task.service')



exports.createTask = async (req, res) => {
    try {
        const task = await taskService.createTask({ ...req.body, userId: req.userId })
        return res.json(task)
    } catch (error) {
        return res.status(error.status || 500).json({ message: error.message });
    }
}



exports.getTasks = async (req, res) => {
    try {
        const tasks = await taskService.getTasks({ userId: req.userId })
        return res.json(tasks)
    } catch (error) {
        return res.status(error.status || 500).json({ message: error.message });
    }
}




exports.changeStatus = async (req, res) => {
    try {
        const { taskId, status } = req.body
        const userId = req.userId

        const task = await taskService.changeStatus({ taskId, userId, status })
        return res.json(task)
    } catch (error) {
        return res.status(error.status || 500).json({ message: error.message });
    }
}



