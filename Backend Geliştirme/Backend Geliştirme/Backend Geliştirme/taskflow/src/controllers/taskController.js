const { readTasks, writeTasks, nextId } = require('../utils/store');

function getTasks(req, res) {
  let tasks = readTasks();
  const { status, priority, sort } = req.query;

  if (status) tasks = tasks.filter((t) => t.status === status);
  if (priority) tasks = tasks.filter((t) => t.priority === priority);

  if (sort) {
    const desc = sort.startsWith('-');
    const field = desc ? sort.slice(1) : sort;
    tasks.sort((a, b) => {
      if (a[field] === undefined || b[field] === undefined) return 0;
      if (a[field] < b[field]) return desc ? 1 : -1;
      if (a[field] > b[field]) return desc ? -1 : 1;
      return 0;
    });
  }

  const page = parseInt(req.query.page, 10);
  const limit = parseInt(req.query.limit, 10);

  if (page > 0 && limit > 0) {
    const total = tasks.length;
    const start = (page - 1) * limit;
    return res.json({
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
      data: tasks.slice(start, start + limit)
    });
  }

  res.json({ total: tasks.length, data: tasks });
}

function getTaskById(req, res) {
  const id = Number(req.params.id);
  const task = readTasks().find((t) => t.id === id);

  if (!task) {
    return res.status(404).json({ message: `${id} numarali gorev bulunamadi` });
  }
  res.json(task);
}

function createTask(req, res) {
  const tasks = readTasks();
  const now = new Date().toISOString();

  const task = {
    id: nextId(tasks),
    title: req.body.title.trim(),
    description: req.body.description.trim(),
    status: req.body.status || 'pending',
    priority: req.body.priority,
    assignee: req.body.assignee.trim().toLowerCase(),
    createdAt: now,
    updatedAt: now
  };

  tasks.push(task);
  writeTasks(tasks);
  res.status(201).json(task);
}

function updateTask(req, res) {
  const id = Number(req.params.id);
  const tasks = readTasks();
  const index = tasks.findIndex((t) => t.id === id);

  if (index === -1) {
    return res.status(404).json({ message: `${id} numarali gorev bulunamadi` });
  }

  const allowed = ['title', 'description', 'status', 'priority', 'assignee'];
  const changes = {};
  allowed.forEach((key) => {
    if (req.body[key] !== undefined) {
      changes[key] = typeof req.body[key] === 'string' ? req.body[key].trim() : req.body[key];
    }
  });
  if (changes.assignee) changes.assignee = changes.assignee.toLowerCase();

  tasks[index] = { ...tasks[index], ...changes, updatedAt: new Date().toISOString() };
  writeTasks(tasks);
  res.json(tasks[index]);
}

function deleteTask(req, res) {
  const id = Number(req.params.id);
  const tasks = readTasks();
  const index = tasks.findIndex((t) => t.id === id);

  if (index === -1) {
    return res.status(404).json({ message: `${id} numarali gorev bulunamadi` });
  }

  const [removed] = tasks.splice(index, 1);
  writeTasks(tasks);
  res.json({ message: 'Gorev silindi', task: removed });
}

function searchTasks(req, res) {
  const keyword = (req.query.keyword || '').trim().toLowerCase();

  if (!keyword) {
    return res.status(400).json({ message: 'keyword parametresi gerekli' });
  }

  const result = readTasks().filter(
    (t) =>
      t.title.toLowerCase().includes(keyword) ||
      t.description.toLowerCase().includes(keyword)
  );
  res.json({ total: result.length, data: result });
}

function getTasksByAssignee(req, res) {
  const name = req.params.name.toLowerCase();
  const result = readTasks().filter((t) => t.assignee === name);
  res.json({ assignee: name, total: result.length, data: result });
}

module.exports = {
  getTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
  searchTasks,
  getTasksByAssignee
};
