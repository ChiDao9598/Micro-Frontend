const express = require('express');
const { db, randomUUID } = require('../db');

const router = express.Router();

// GET /api/conversations
router.get('/', (_req, res) => {
  const convs = db.get('conversations').orderBy(['updated_at'], ['desc']).value();
  res.json(convs.map((c) => ({
    ...toConversation(c),
    messageCount: db.get('messages').filter({ conversation_id: c.id }).size().value(),
  })));
});

// POST /api/conversations
router.post('/', (req, res) => {
  const { title = 'New Conversation', model = 'claude-3-5-sonnet' } = req.body ?? {};
  const id = randomUUID();
  const now = new Date().toISOString();
  const conv = { id, title, model, starred: false, created_at: now, updated_at: now };
  db.get('conversations').push(conv).write();
  res.status(201).json({ ...toConversation(conv), messageCount: 0 });
});

// GET /api/conversations/:id — with messages
router.get('/:id', (req, res) => {
  const conv = db.get('conversations').find({ id: req.params.id }).value();
  if (!conv) return res.status(404).json({ error: 'Not found' });

  const messages = db
    .get('messages')
    .filter({ conversation_id: req.params.id })
    .orderBy(['created_at'], ['asc'])
    .map(toMessage)
    .value();

  res.json({ ...toConversation(conv), messageCount: messages.length, messages });
});

// PUT /api/conversations/:id
router.put('/:id', (req, res) => {
  const conv = db.get('conversations').find({ id: req.params.id }).value();
  if (!conv) return res.status(404).json({ error: 'Not found' });

  const { title, starred } = req.body ?? {};
  db.get('conversations').find({ id: req.params.id }).assign({
    ...(title !== undefined && { title }),
    ...(starred !== undefined && { starred }),
    updated_at: new Date().toISOString(),
  }).write();
  res.json({ ok: true });
});

// DELETE /api/conversations/:id
router.delete('/:id', (req, res) => {
  db.get('messages').remove({ conversation_id: req.params.id }).write();
  db.get('conversations').remove({ id: req.params.id }).write();
  res.json({ ok: true });
});

function toConversation(c) {
  return { id: c.id, title: c.title, model: c.model, isFavorite: c.starred === true || c.starred === 1, createdAt: c.created_at, updatedAt: c.updated_at };
}

function toMessage(m) {
  return { id: m.id, role: m.role, content: m.content, timestamp: m.created_at };
}

module.exports = router;
