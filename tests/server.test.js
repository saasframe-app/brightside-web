import test from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from '../src/server.js';

// Confirms the homepage footer contains the requested company, privacy link and current year.
test('homepage footer displays the company, privacy link and current year', async () => {
  const server = createServer();
  await new Promise((resolve) => server.listen(0, resolve));
  const { port } = server.address();

  try {
    const response = await fetch(`http://127.0.0.1:${port}/`);
    const page = await response.text();
    assert.equal(response.status, 200);
    assert.match(page, /<span>Brightside Solar<\/span>/);
    assert.match(page, /<a href="\/privacy">Privacy<\/a>/);
    assert.match(page, new RegExp(`© ${new Date().getFullYear()} Brightside Solar`));
  } finally {
    await new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve()));
  }
});

// Confirms the footer link resolves to a dedicated privacy destination.
test('privacy link destination is available', async () => {
  const server = createServer();
  await new Promise((resolve) => server.listen(0, resolve));
  const { port } = server.address();

  try {
    const response = await fetch(`http://127.0.0.1:${port}/privacy`);
    const page = await response.text();
    assert.equal(response.status, 200);
    assert.match(page, /<h1>Privacy<\/h1>/);
  } finally {
    await new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve()));
  }
});
