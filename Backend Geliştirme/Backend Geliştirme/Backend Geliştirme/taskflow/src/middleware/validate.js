const PRIORITIES = ['low', 'medium', 'high'];
const STATUSES = ['pending', 'in-progress', 'completed'];

function isBlank(value) {
  return typeof value !== 'string' || value.trim() === '';
}

function validateTask(isUpdate = false) {
  return (req, res, next) => {
    const { title, description, priority, assignee, status } = req.body;
    const errors = [];

    if (!isUpdate || title !== undefined) {
      if (isBlank(title)) errors.push('title zorunlu ve bos olamaz');
      else if (title.trim().length < 3) errors.push('title en az 3 karakter olmali');
    }

    if (!isUpdate || description !== undefined) {
      if (isBlank(description)) errors.push('description zorunlu ve bos olamaz');
    }

    if (!isUpdate || priority !== undefined) {
      if (!PRIORITIES.includes(priority)) {
        errors.push(`priority su degerlerden biri olmali: ${PRIORITIES.join(', ')}`);
      }
    }

    if (!isUpdate || assignee !== undefined) {
      if (isBlank(assignee)) errors.push('assignee zorunlu ve bos olamaz');
    }

    if (status !== undefined && !STATUSES.includes(status)) {
      errors.push(`status su degerlerden biri olmali: ${STATUSES.join(', ')}`);
    }

    if (isUpdate && Object.keys(req.body).length === 0) {
      errors.push('guncellenecek en az bir alan gonderilmeli');
    }

    if (errors.length > 0) {
      return res.status(400).json({ message: 'Gecersiz veri', errors });
    }
    next();
  };
}

module.exports = { validateTask };
