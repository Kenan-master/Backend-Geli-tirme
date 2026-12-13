const { readTasks } = require('../utils/store');

function completedCount(req, res) {
  const count = readTasks().filter((t) => t.status === 'completed').length;
  res.json({ completed: count });
}

function pendingCount(req, res) {
  const count = readTasks().filter((t) => t.status === 'pending').length;
  res.json({ pending: count });
}

function summary(req, res) {
  const tasks = readTasks();

  const countBy = (key) =>
    tasks.reduce((acc, t) => {
      acc[t[key]] = (acc[t[key]] || 0) + 1;
      return acc;
    }, {});

  res.json({
    total: tasks.length,
    byStatus: countBy('status'),
    byPriority: countBy('priority'),
    byAssignee: countBy('assignee')
  });
}

module.exports = { completedCount, pendingCount, summary };
