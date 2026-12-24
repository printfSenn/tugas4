const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const testDb = path.join(os.tmpdir(), 'tugas4-express-test.db');
for (const file of [testDb, `${testDb}-wal`, `${testDb}-shm`]) {
  try { fs.unlinkSync(file); } catch (err) { if (err.code !== 'ENOENT') throw err; }
}

process.env.JWT_SECRET = 'test-secret';
process.env.JWT_EXPIRES_IN = '1h';
process.env.DB_FILE = testDb;

const app = require('./src/app');
const db = require('./src/config/db');

async function request(baseUrl, method, endpoint, body, token) {
  const response = await fetch(`${baseUrl}${endpoint}`, {
    method,
    headers: {
      ...(body ? { 'Content-Type': 'application/json' } : {}),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  return { status: response.status, body: await response.json() };
}

async function run() {
  const server = await new Promise((resolve) => {
    const instance = app.listen(0, () => resolve(instance));
  });
  const baseUrl = `http://127.0.0.1:${server.address().port}`;

  try {
    let result = await request(baseUrl, 'GET', '/api/tasks');
    assert.equal(result.status, 401);

    result = await request(baseUrl, 'POST', '/api/auth/register', {
      username: 'tester', password: 'rahasia123',
    });
    assert.equal(result.status, 201);

    result = await request(baseUrl, 'POST', '/api/auth/login', {
      username: 'tester', password: 'rahasia123',
    });
    assert.equal(result.status, 200);
    const { token } = result.body;
    assert.ok(token);

    result = await request(baseUrl, 'POST', '/api/tasks', {
      title: 'Tugas 4', description: 'CRUD Express', status: 'todo',
    }, token);
    assert.equal(result.status, 201);
    const taskId = result.body.data.id;

    result = await request(baseUrl, 'GET', '/api/tasks', undefined, token);
    assert.equal(result.status, 200);
    assert.equal(result.body.count, 1);

    result = await request(baseUrl, 'PUT', `/api/tasks/${taskId}`, {
      title: 'Tugas 4 selesai', status: 'done',
    }, token);
    assert.equal(result.status, 200);
    assert.equal(result.body.data.status, 'done');

    result = await request(baseUrl, 'DELETE', `/api/tasks/${taskId}`, undefined, token);
    assert.equal(result.status, 200);

    result = await request(baseUrl, 'GET', `/api/tasks/${taskId}`, undefined, token);
    assert.equal(result.status, 404);

    result = await request(baseUrl, 'POST', '/api/transactions', {
      type: 'income', title: 'Uang saku', amount: 150000,
    }, token);
    assert.equal(result.status, 201);
    assert.equal(result.body.data.type, 'income');
    assert.equal(result.body.data.amount, 150000);
    const transactionId = result.body.data.id;

    result = await request(baseUrl, 'GET', '/api/transactions', undefined, token);
    assert.equal(result.status, 200);
    assert.equal(result.body.count, 1);

    result = await request(baseUrl, 'POST', '/api/transactions', {
      type: 'expense', title: 'Makan siang', amount: 25000,
    }, token);
    assert.equal(result.status, 201);

    result = await request(baseUrl, 'GET', '/api/transactions?type=income', undefined, token);
    assert.equal(result.status, 200);
    assert.equal(result.body.count, 1);

    result = await request(baseUrl, 'POST', '/api/transactions', {
      type: 'expense', title: '', amount: 1,
    }, token);
    assert.equal(result.status, 400);

    result = await request(baseUrl, 'DELETE', `/api/transactions/${transactionId}`, undefined, token);
    assert.equal(result.status, 200);

    console.log('Semua test API lulus.');
  } finally {
    await new Promise((resolve) => server.close(resolve));
    db.close();
    for (const file of [testDb, `${testDb}-wal`, `${testDb}-shm`]) {
      try { fs.unlinkSync(file); } catch (err) { if (err.code !== 'ENOENT') throw err; }
    }
  }
}

run().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
