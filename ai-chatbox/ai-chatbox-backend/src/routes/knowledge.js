const express = require('express');
const multer = require('multer');
const { db, randomUUID } = require('../db');

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 20 * 1024 * 1024 } });

// GET /api/knowledge/folders
router.get('/folders', (_req, res) => {
  const folders = db.get('knowledge_folders').orderBy(['name'], ['asc']).value();
  res.json(folders.map((f) => ({
    id: f.id, name: f.name, created_at: f.created_at,
    documentCount: db.get('knowledge_documents').filter({ folder_id: f.id }).size().value(),
  })));
});

// POST /api/knowledge/folders
router.post('/folders', (req, res) => {
  const { name } = req.body ?? {};
  if (!name) return res.status(400).json({ error: 'name is required' });
  const folder = { id: randomUUID(), name, created_at: new Date().toISOString() };
  db.get('knowledge_folders').push(folder).write();
  res.status(201).json({ ...folder, documentCount: 0 });
});

// DELETE /api/knowledge/folders/:id
router.delete('/folders/:id', (req, res) => {
  db.get('knowledge_documents').filter({ folder_id: req.params.id }).each((d) => {
    db.get('knowledge_documents').find({ id: d.id }).assign({ folder_id: null }).write();
  });
  db.get('knowledge_folders').remove({ id: req.params.id }).write();
  res.json({ ok: true });
});

// GET /api/knowledge/documents?folderId=&search=
router.get('/documents', (req, res) => {
  const { folderId, search } = req.query;
  let docs = db.get('knowledge_documents').orderBy(['created_at'], ['desc']).value();

  if (folderId === 'unorganized') {
    docs = docs.filter((d) => !d.folder_id);
  } else if (folderId) {
    docs = docs.filter((d) => d.folder_id === folderId);
  }
  if (search) {
    const q = search.toLowerCase();
    docs = docs.filter((d) => d.name.toLowerCase().includes(q) || (d.summary || '').toLowerCase().includes(q));
  }

  res.json(docs.map(toDocument));
});

// POST /api/knowledge/documents (multipart/form-data)
router.post('/documents', upload.single('file'), (req, res) => {
  const file = req.file;
  if (!file) return res.status(400).json({ error: 'file is required' });

  const folderId = req.body.folderId || null;
  const ext = file.originalname.split('.').pop()?.toLowerCase() ?? 'txt';
  const typeMap = { pdf: 'pdf', md: 'md', txt: 'txt', docx: 'docx' };
  const now = new Date().toISOString();

  const doc = {
    id: randomUUID(),
    folder_id: folderId,
    name: file.originalname,
    type: typeMap[ext] ?? 'txt',
    size: file.size,
    summary: '',
    status: 'processing',
    indexed_at: null,
    created_at: now,
  };

  db.get('knowledge_documents').push(doc).write();
  res.status(201).json(toDocument(doc));

  // Simulate async indexing
  setTimeout(() => {
    db.get('knowledge_documents').find({ id: doc.id }).assign({
      status: 'indexed',
      summary: `Indexed document: ${file.originalname}. Ready for semantic search and RAG retrieval.`,
      indexed_at: new Date().toISOString(),
    }).write();
  }, 2000);
});

// DELETE /api/knowledge/documents/:id
router.delete('/documents/:id', (req, res) => {
  db.get('knowledge_documents').remove({ id: req.params.id }).write();
  res.json({ ok: true });
});

function toDocument(d) {
  return {
    id: d.id, folderId: d.folder_id, name: d.name, type: d.type, size: d.size,
    summary: d.summary, status: d.status, indexedAt: d.indexed_at, uploadedAt: d.created_at,
  };
}

module.exports = router;
