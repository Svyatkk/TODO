const prisma = require('../prisma');


exports.createTask = async ({ title, description, status, userId }) => {
    const task = await prisma.todo.create({
        data: {
            title: title,
            description: description,
            status: status,
            userId: userId
        }
    })
    return task
}



exports.getTasks = async ({ userId }) => {
    const tasks = await prisma.todo.findMany({
        where: {
            userId: userId
        }
    })
    return tasks
}

exports.changeStatus = async ({ status, taskId, userId }) => {
    const task = await prisma.todo.update({
        where: {
            id: taskId,
            userId: userId
        },
        data: {
            status: status
        }
    })
    return task
}






