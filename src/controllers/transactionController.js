const db = require('../config/db');

const TYPES = ['income', 'expense'];

function normalizeTransaction(row) {
  return {
    id: row.id,
    type: row.type,
    title: row.title,
    amount: row.amount,
    date: row.date,
  };
}

exports.create = (req, res) => {
  const { type, title, amount, date } = req.body || {};
  const numericAmount = Number(amount);

  if (!TYPES.includes(type)) {
    return res.status(400).json({ message: 'type harus income atau expense' });
  }
  if (!title || !String(title).trim()) {
    return res.status(400).json({ message: 'title wajib diisi' });
  }
  if (!Number.isSafeInteger(numericAmount) || numericAmount <= 0) {
    return res.status(400).json({ message: 'amount harus bilangan bulat lebih dari 0' });
  }

  const transactionDate = date || new Date().toISOString();
  const info = db.prepare(
    'INSERT INTO transactions (user_id, type, title, amount, date) VALUES (?, ?, ?, ?, ?)'
  ).run(req.user.id, type, String(title).trim(), numericAmount, transactionDate);

  const transaction = db.prepare(
    'SELECT id, type, title, amount, date FROM transactions WHERE id = ? AND user_id = ?'
  ).get(info.lastInsertRowid, req.user.id);

  res.status(201).json({ message: 'Transaksi berhasil dibuat', data: normalizeTransaction(transaction) });
};

exports.getAll = (req, res) => {
  const { type } = req.query;
  if (type && !TYPES.includes(type)) {
    return res.status(400).json({ message: 'type harus income atau expense' });
  }

  const rows = type
    ? db.prepare('SELECT id, type, title, amount, date FROM transactions WHERE user_id = ? AND type = ? ORDER BY id DESC').all(req.user.id, type)
    : db.prepare('SELECT id, type, title, amount, date FROM transactions WHERE user_id = ? ORDER BY id DESC').all(req.user.id);

  res.status(200).json({ message: 'Berhasil mengambil transaksi', count: rows.length, data: rows.map(normalizeTransaction) });
};

exports.getById = (req, res) => {
  const transaction = db.prepare(
    'SELECT id, type, title, amount, date FROM transactions WHERE id = ? AND user_id = ?'
  ).get(req.params.id, req.user.id);

  if (!transaction) return res.status(404).json({ message: 'Transaksi tidak ditemukan' });
  res.status(200).json({ message: 'Berhasil mengambil transaksi', data: normalizeTransaction(transaction) });
};

exports.remove = (req, res) => {
  const info = db.prepare('DELETE FROM transactions WHERE id = ? AND user_id = ?').run(req.params.id, req.user.id);
  if (info.changes === 0) return res.status(404).json({ message: 'Transaksi tidak ditemukan' });
  res.status(200).json({ message: 'Transaksi berhasil dihapus' });
};
