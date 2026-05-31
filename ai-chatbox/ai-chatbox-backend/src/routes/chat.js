const express = require('express');
const Groq = require('groq-sdk');
const { db, randomUUID } = require('../db');

const router = express.Router();

const MODEL_MAP = {
  'llama-3.3-70b': 'llama-3.3-70b-versatile',
  'llama-3.1-8b':  'llama-3.1-8b-instant',
  'mixtral-8x7b':  'mixtral-8x7b-32768',
};

router.post('/', async (req, res) => {
  const { conversationId, message, model = 'claude-3-5-sonnet' } = req.body;

  if (!conversationId || !message) {
    return res.status(400).json({ error: 'conversationId and message are required' });
  }

  // SSE headers
  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');
  res.flushHeaders();

  const send = (data) => res.write(`data: ${JSON.stringify(data)}\n\n`);

  try {
    // Fetch conversation history for context
    const history = db
      .get('messages')
      .filter({ conversation_id: conversationId })
      .orderBy(['created_at'], ['asc'])
      .map((m) => ({ role: m.role, content: m.content }))
      .value();

    // Persist user message
    const userMsgId = randomUUID();
    const now = new Date().toISOString();
    db.get('messages').push({ id: userMsgId, conversation_id: conversationId, role: 'user', content: message, created_at: now }).write();
    db.get('conversations').find({ id: conversationId }).assign({ updated_at: now }).write();

    // Auto-title on first message
    const conv = db.get('conversations').find({ id: conversationId }).value();
    if (conv?.title === 'New Conversation') {
      const autoTitle = message.length > 60 ? message.slice(0, 60) + '…' : message;
      db.get('conversations').find({ id: conversationId }).assign({ title: autoTitle }).write();
      send({ type: 'title', title: autoTitle });
    }

    // Resolve API key: settings table → env
    const settings = db.get('settings').value();
    const apiKey = settings?.groq_api_key || process.env.GROQ_API_KEY;

    if (!apiKey) {
      send({ type: 'error', message: 'No Groq API key configured. Add it in Settings or set GROQ_API_KEY in backend .env.' });
      return res.end();
    }

    const client = new Groq({ apiKey });
    const groqModel = MODEL_MAP[model] || 'llama-3.3-70b-versatile';
    const assistantMsgId = randomUUID();
    let fullContent = '';

    const stream = await client.chat.completions.create({
      model: groqModel,
      max_tokens: 2048,
      messages: [...history, { role: 'user', content: message }],
      stream: true,
    });

    for await (const chunk of stream) {
      const text = chunk.choices[0]?.delta?.content ?? '';
      if (text) {
        fullContent += text;
        send({ type: 'delta', content: text, messageId: assistantMsgId });
      }
    }

    // Persist assistant message
    db.get('messages').push({
      id: assistantMsgId,
      conversation_id: conversationId,
      role: 'assistant',
      content: fullContent,
      created_at: new Date().toISOString(),
    }).write();

    send({ type: 'done', messageId: assistantMsgId, userMessageId: userMsgId });
    res.end();
  } catch (err) {
    console.error('Chat stream error:', err);
    send({ type: 'error', message: err.message });
    res.end();
  }
});

module.exports = router;
