const router = require('express').Router();
const taskController = require('../controllers/task.controller');
const auth = require('../middleware/auth.middleware');

router.post('/createTask', auth, taskController.createTask);
router.post('/getTasks', auth, taskController.getTasks);
router.patch('/changeStatus', auth, taskController.changeStatus);



module.exports = router;