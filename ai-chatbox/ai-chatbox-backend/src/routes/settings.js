const express = require('express');
const { db } = require('../db');

const router = express.Router();

// GET /api/settings
router.get('/', (_req, res) => {
  res.json(toSettings(db.get('settings').value()));
});

// PUT /api/settings
router.put('/', (req, res) => {
  const {
    userName, userEmail, userRole, userOrganization,
    theme, language, defaultModel,
    streamingEnabled, markdownEnabled, notificationsEnabled,
    groqApiKey,
  } = req.body ?? {};

  const updates = {};
  if (userName !== undefined) updates.user_name = userName;
  if (userEmail !== undefined) updates.user_email = userEmail;
  if (userRole !== undefined) updates.user_role = userRole;
  if (userOrganization !== undefined) updates.user_organization = userOrganization;
  if (theme !== undefined) updates.theme = theme;
  if (language !== undefined) updates.language = language;
  if (defaultModel !== undefined) updates.default_model = defaultModel;
  if (streamingEnabled !== undefined) updates.streaming_enabled = streamingEnabled;
  if (markdownEnabled !== undefined) updates.markdown_enabled = markdownEnabled;
  if (notificationsEnabled !== undefined) updates.notifications_enabled = notificationsEnabled;
  if (groqApiKey !== undefined) updates.groq_api_key = groqApiKey;

  db.set('settings', { ...db.get('settings').value(), ...updates }).write();
  res.json(toSettings(db.get('settings').value()));
});

function toSettings(s) {
  return {
    profile: { name: s.user_name, email: s.user_email, role: s.user_role, organization: s.user_organization, avatar: '' },
    theme: s.theme,
    language: s.language,
    defaultModel: s.default_model,
    streamingEnabled: s.streaming_enabled,
    markdownEnabled: s.markdown_enabled,
    notificationsEnabled: s.notifications_enabled,
    apiKey: s.groq_api_key ? '••••••••••••••••' : '',
  };
}

module.exports = router;
