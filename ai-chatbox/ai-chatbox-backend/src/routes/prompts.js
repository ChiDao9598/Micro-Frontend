const express = require('express');
const { db, randomUUID } = require('../db');

const router = express.Router();

// GET /api/prompts?search=&category=&favorites=true
router.get('/', (req, res) => {
  const { search, category, favorites } = req.query;
  let prompts = db.get('prompts').orderBy(['updated_at'], ['desc']).value();

  if (category && category !== 'All') prompts = prompts.filter((p) => p.category === category);
  if (favorites === 'true') prompts = prompts.filter((p) => p.is_favorite);
  if (search) {
    const q = search.toLowerCase();
    prompts = prompts.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.content.toLowerCase().includes(q) ||
        (p.tags || []).some((t) => t.toLowerCase().includes(q)),
    );
  }

  res.json(prompts.map(toPrompt));
});

// POST /api/prompts
router.post('/', (req, res) => {
  const { title, content, category, tags = [], isFavorite = false } = req.body ?? {};
  if (!title || !content || !category) return res.status(400).json({ error: 'title, content, category required' });

  const id = randomUUID();
  const now = new Date().toISOString();
  const prompt = { id, title, content, category, tags, usage_count: 0, is_favorite: isFavorite, created_at: now, updated_at: now };
  db.get('prompts').push(prompt).write();
  res.status(201).json(toPrompt(prompt));
});

// PUT /api/prompts/:id
router.put('/:id', (req, res) => {
  const p = db.get('prompts').find({ id: req.params.id }).value();
  if (!p) return res.status(404).json({ error: 'Not found' });

  const { title, content, category, tags, isFavorite } = req.body ?? {};
  db.get('prompts').find({ id: req.params.id }).assign({
    ...(title !== undefined && { title }),
    ...(content !== undefined && { content }),
    ...(category !== undefined && { category }),
    ...(tags !== undefined && { tags }),
    ...(isFavorite !== undefined && { is_favorite: isFavorite }),
    updated_at: new Date().toISOString(),
  }).write();

  res.json(toPrompt(db.get('prompts').find({ id: req.params.id }).value()));
});

// DELETE /api/prompts/:id
router.delete('/:id', (req, res) => {
  db.get('prompts').remove({ id: req.params.id }).write();
  res.json({ ok: true });
});

// POST /api/prompts/:id/use
router.post('/:id/use', (req, res) => {
  const p = db.get('prompts').find({ id: req.params.id }).value();
  if (!p) return res.status(404).json({ error: 'Not found' });
  db.get('prompts').find({ id: req.params.id }).assign({
    usage_count: (p.usage_count || 0) + 1,
    updated_at: new Date().toISOString(),
  }).write();
  res.json({ ok: true });
});

function toPrompt(p) {
  return {
    id: p.id, title: p.title, content: p.content, category: p.category,
    tags: p.tags || [], isFavorite: !!p.is_favorite, usageCount: p.usage_count || 0,
    createdAt: p.created_at, updatedAt: p.updated_at,
  };
}

module.exports = router;
