const express = require('express');
const { db } = require('../db');

const router = express.Router();

// GET /api/analytics
router.get('/', (_req, res) => {
  const conversations = db.get('conversations').value();
  const messages = db.get('messages').value();
  const documents = db.get('knowledge_documents').value();
  const prompts = db.get('prompts').value();

  const totalConversations = conversations.length;
  const totalMessages = messages.length;
  const totalDocuments = documents.length;
  const totalPrompts = prompts.length;
  const tokensUsed = totalMessages * 450;

  // Daily usage — last 30 days
  const dailyUsage = buildDailyArray(30, messages, conversations);
  const weeklyUsage = buildWeeklyArray(dailyUsage);

  // Category usage from prompts
  const categoryMap = {};
  for (const p of prompts) {
    if (!categoryMap[p.category]) categoryMap[p.category] = 0;
    categoryMap[p.category] += p.usage_count || 0;
  }
  const totalUsage = Object.values(categoryMap).reduce((s, v) => s + v, 0) || 1;
  const categoryUsage = Object.entries(categoryMap)
    .map(([category, count]) => ({ category, count, percentage: Math.round((count / totalUsage) * 100) }))
    .sort((a, b) => b.count - a.count);

  // Recent activity: last 6 events (user messages + document uploads)
  const recentUserMsgs = messages
    .filter((m) => m.role === 'user')
    .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
    .slice(0, 3)
    .map((m) => {
      const conv = conversations.find((c) => c.id === m.conversation_id);
      return { type: 'chat', label: `Chatted: ${conv?.title ?? 'Conversation'}`, time: m.created_at };
    });

  const recentDocs = [...documents]
    .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
    .slice(0, 3)
    .map((d) => ({ type: 'knowledge', label: `Uploaded: ${d.name}`, time: d.created_at }));

  const recentActivity = [...recentUserMsgs, ...recentDocs]
    .sort((a, b) => new Date(b.time) - new Date(a.time))
    .slice(0, 6)
    .map((r) => ({ ...r, time: formatRelativeTime(r.time) }));

  res.json({ stats: { totalConversations, totalMessages, totalDocuments, totalPrompts, tokensUsed, avgResponseTime: 1.4 }, dailyUsage, weeklyUsage, categoryUsage, recentActivity });
});

function buildDailyArray(days, messages, conversations) {
  const result = [];
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const key = d.toISOString().split('T')[0];
    const msgs = messages.filter((m) => m.created_at.startsWith(key)).length;
    const convs = conversations.filter((c) => c.created_at.startsWith(key)).length;
    result.push({ date: key, messages: msgs, conversations: convs, tokens: msgs * 450 });
  }
  return result;
}

function buildWeeklyArray(daily) {
  const weeks = [];
  for (let i = 0; i < 12; i++) {
    const slice = daily.slice(Math.max(0, daily.length - (i + 1) * 7), daily.length - i * 7);
    if (!slice.length) continue;
    weeks.unshift({
      date: `W${12 - i}`,
      messages: slice.reduce((s, d) => s + d.messages, 0),
      conversations: slice.reduce((s, d) => s + d.conversations, 0),
      tokens: slice.reduce((s, d) => s + d.tokens, 0),
    });
  }
  return weeks;
}

function formatRelativeTime(iso) {
  const diff = Date.now() - new Date(iso).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return 'just now';
  if (mins < 60) return `${mins} min ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours} hour${hours > 1 ? 's' : ''} ago`;
  const days = Math.floor(hours / 24);
  return days === 1 ? 'Yesterday' : `${days} days ago`;
}

module.exports = router;
