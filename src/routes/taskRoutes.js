const express = require('express');
const {
  getTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
} = require('../controllers/taskController');
const { protect } = require('../middlewares/authMiddleware');
const validate = require('../middlewares/validateRequest');
const { createTaskSchema, updateTaskSchema } = require('../schemas/taskSchema');

const router = express.Router();

// Apply protect middleware to all task routes
router.use(protect);

router.route('/')
  .get(getTasks)
  .post(validate(createTaskSchema), createTask);

router.route('/:id')
  .get(getTaskById)
  .put(validate(updateTaskSchema), updateTask)
  .delete(deleteTask);

module.exports = router;
