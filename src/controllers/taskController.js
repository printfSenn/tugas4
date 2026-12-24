const db = require('../config/db');

const STATUSES = ['todo', 'doing', 'done'];

exports.create = (req, res) => {
  const { title, description = null, status = 'todo', due_date = null } = req.body || {};
  if (!title || !String(title).trim()) {
    return res.status(400).json({ message: 'title wajib diisi' });
  }
  if (!STATUSES.includes(status)) {
    return res.status(400).json({ message: `status harus salah satu dari: ${STATUSES.join(', ')}` });
  }

  const info = db
    .prepare('INSERT INTO tasks (user_id, title, description, status, due_date) VALUES (?, ?, ?, ?, ?)')
    .run(req.user.id, String(title).trim(), description, status, due_date);

  const task = db.prepare('SELECT * FROM tasks WHERE id = ?').get(info.lastInsertRowid);
  res.status(201).json({ message: 'Task berhasil dibuat', data: task });
};

exports.getAll = (req, res) => {
  const { status } = req.query;
  let rows;
  if (status) {
    if (!STATUSES.includes(status)) {
      return res.status(400).json({ message: `status harus salah satu dari: ${STATUSES.join(', ')}` });
    }
    rows = db.prepare('SELECT * FROM tasks WHERE user_id = ? AND status = ? ORDER BY id DESC').all(req.user.id, status);
  } else {
    rows = db.prepare('SELECT * FROM tasks WHERE user_id = ? ORDER BY id DESC').all(req.user.id);
  }
  res.status(200).json({ message: 'Berhasil mengambil data', count: rows.length, data: rows });
};

exports.getById = (req, res) => {
  const task = db.prepare('SELECT * FROM tasks WHERE id = ? AND user_id = ?').get(req.params.id, req.user.id);
  if (!task) return res.status(404).json({ message: 'Task tidak ditemukan' });
  res.status(200).json({ message: 'Berhasil mengambil data', data: task });
};

exports.update = (req, res) => {
  const task = db.prepare('SELECT * FROM tasks WHERE id = ? AND user_id = ?').get(req.params.id, req.user.id);
  if (!task) return res.status(404).json({ message: 'Task tidak ditemukan' });

  const { title, description, status, due_date } = req.body || {};
  if (!title || !String(title).trim()) {
    return res.status(400).json({ message: 'title wajib diisi' });
  }
  const newStatus = status ?? task.status;
  if (!STATUSES.includes(newStatus)) {
    return res.status(400).json({ message: `status harus salah satu dari: ${STATUSES.join(', ')}` });
  }

  db.prepare(
    `UPDATE tasks SET title = ?, description = ?, status = ?, due_date = ?, updated_at = CURRENT_TIMESTAMP
     WHERE id = ? AND user_id = ?`
  ).run(
    String(title).trim(),
    description ?? null,
    newStatus,
    due_date ?? null,
    req.params.id,
    req.user.id
  );

  const updated = db.prepare('SELECT * FROM tasks WHERE id = ?').get(req.params.id);
  res.status(200).json({ message: 'Task berhasil diperbarui', data: updated });
};

exports.remove = (req, res) => {
  const info = db.prepare('DELETE FROM tasks WHERE id = ? AND user_id = ?').run(req.params.id, req.user.id);
  if (info.changes === 0) return res.status(404).json({ message: 'Task tidak ditemukan' });
  res.status(200).json({ message: 'Task berhasil dihapus' });
};
