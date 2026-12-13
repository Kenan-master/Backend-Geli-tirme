const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '..', 'data', 'tasks.json');

function readTasks() {
  try {
    const raw = fs.readFileSync(filePath, 'utf-8');
    return JSON.parse(raw || '[]');
  } catch (err) {
    if (err.code === 'ENOENT') return [];
    throw err;
  }
}

function writeTasks(tasks) {
  fs.writeFileSync(filePath, JSON.stringify(tasks, null, 2), 'utf-8');
}

function nextId(tasks) {
  if (tasks.length === 0) return 1;
  return Math.max(...tasks.map((t) => t.id)) + 1;
}

module.exports = { readTasks, writeTasks, nextId };
