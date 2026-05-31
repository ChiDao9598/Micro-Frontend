const low = require('lowdb');
const FileSync = require('lowdb/adapters/FileSync');
const path = require('path');
const { randomUUID } = require('crypto');

const adapter = new FileSync(path.join(__dirname, '../db.json'));
const db = low(adapter);

const _now = new Date();
const daysAgo = (n) => new Date(_now - 86400000 * n).toISOString();

const DEFAULT_SETTINGS = {
  user_name: 'Alex Chen',
  user_email: 'alex.chen@enterprise.io',
  user_role: 'Senior Frontend Engineer',
  user_organization: 'Enterprise Corp',
  theme: 'dark',
  language: 'en',
  default_model: 'llama-3.3-70b',
  streaming_enabled: true,
  markdown_enabled: true,
  notifications_enabled: true,
  groq_api_key: '',
};

const SEED_PROMPTS = [
  { id: 'p1', title: 'Code Review Expert', content: 'You are a senior software engineer. Review the following code for bugs, performance issues, security vulnerabilities, and adherence to best practices. Provide specific, actionable feedback.\n\n```\n{code}\n```', category: 'Development', tags: ['code-review', 'best-practices', 'security'], usage_count: 47, is_favorite: true, created_at: daysAgo(30), updated_at: daysAgo(2) },
  { id: 'p2', title: 'System Design Architect', content: 'Design a scalable system for {problem}. Consider: 1) Functional requirements 2) Non-functional requirements (scale, latency, availability) 3) Data model 4) API design 5) Component diagram 6) Trade-offs. Estimate: {scale} users, {requests} RPS.', category: 'Architecture', tags: ['system-design', 'scalability', 'architecture'], usage_count: 32, is_favorite: true, created_at: daysAgo(20), updated_at: daysAgo(1) },
  { id: 'p3', title: 'CI/CD Pipeline Design', content: 'Design a CI/CD pipeline for {project_type} project. Include: build steps, test stages (unit, integration, e2e), security scanning (SAST/DAST), deployment strategy (blue-green / canary), rollback mechanism. Target platform: {platform}.', category: 'DevOps', tags: ['ci-cd', 'devops', 'automation'], usage_count: 18, is_favorite: false, created_at: daysAgo(15), updated_at: daysAgo(5) },
  { id: 'p4', title: 'Business Requirements Analyst', content: 'Analyze these business requirements and produce: 1) User stories in Given/When/Then format 2) Acceptance criteria 3) Edge cases and exceptions 4) Dependencies 5) Risk assessment\n\nRequirements: {requirements}', category: 'Business', tags: ['business-analysis', 'requirements', 'user-stories'], usage_count: 24, is_favorite: false, created_at: daysAgo(10), updated_at: daysAgo(3) },
  { id: 'p5', title: 'Technical Documentation Writer', content: 'Write comprehensive technical documentation for {component/API/service}. Include: Overview, Prerequisites, Quick start, API reference, Code examples, Troubleshooting, FAQ. Audience: {audience_level} developers.', category: 'Documentation', tags: ['documentation', 'technical-writing', 'api-docs'], usage_count: 29, is_favorite: false, created_at: daysAgo(8), updated_at: daysAgo(1) },
  { id: 'p6', title: 'Test Strategy Generator', content: 'Create a comprehensive test strategy for {feature}. Cover: Unit tests (what to mock, what not to), Integration tests, E2E scenarios, Performance tests, Security tests. Use {testing_framework}. Aim for {coverage}% coverage.', category: 'Testing', tags: ['testing', 'quality', 'tdd'], usage_count: 15, is_favorite: true, created_at: daysAgo(12), updated_at: daysAgo(4) },
  { id: 'p7', title: 'STAR Interview Coach', content: 'I\'m interviewing for {role} at {company}. Help me structure a STAR answer for this question: "{question}". My background: {experience}. Focus on quantifiable impact and leadership qualities. Keep it under 3 minutes when spoken.', category: 'Interview Prep', tags: ['interview', 'career', 'star-method'], usage_count: 38, is_favorite: true, created_at: daysAgo(25), updated_at: daysAgo(2) },
  { id: 'p8', title: 'Kubernetes Troubleshooter', content: 'My Kubernetes pod/deployment is having issues. Help me diagnose and fix. Symptoms: {symptoms}. Cluster info: {k8s_version}, {cloud_provider}. Relevant manifests:\n\n{yaml}', category: 'DevOps', tags: ['kubernetes', 'devops', 'debugging'], usage_count: 11, is_favorite: false, created_at: daysAgo(6), updated_at: daysAgo(1) },
];

const SEED_FOLDERS = [
  { id: 'f1', name: 'Architecture Docs', created_at: daysAgo(30) },
  { id: 'f2', name: 'API References', created_at: daysAgo(25) },
  { id: 'f3', name: 'Runbooks', created_at: daysAgo(20) },
  { id: 'f4', name: 'Meeting Notes', created_at: daysAgo(15) },
];

const SEED_DOCUMENTS = [
  { id: 'd1', folder_id: 'f1', name: 'Micro-frontend Architecture Guide.pdf', type: 'pdf', size: 2457600, summary: 'Comprehensive guide to micro-frontend patterns, Single-SPA integration, and deployment strategies.', status: 'indexed', indexed_at: daysAgo(10), created_at: daysAgo(10) },
  { id: 'd2', folder_id: 'f1', name: 'System Design Principles.md', type: 'md', size: 45000, summary: 'Core principles for designing scalable distributed systems at enterprise scale.', status: 'indexed', indexed_at: daysAgo(8), created_at: daysAgo(8) },
  { id: 'd3', folder_id: 'f1', name: 'Cloud Architecture Patterns.pdf', type: 'pdf', size: 5120000, summary: 'AWS/GCP/Azure architecture patterns for high-availability applications.', status: 'indexed', indexed_at: daysAgo(15), created_at: daysAgo(15) },
  { id: 'd4', folder_id: 'f2', name: 'REST API Standards.md', type: 'md', size: 32000, summary: 'Company-wide REST API design standards, versioning, and error handling conventions.', status: 'indexed', indexed_at: daysAgo(5), created_at: daysAgo(5) },
  { id: 'd5', folder_id: 'f2', name: 'GraphQL Schema Reference.pdf', type: 'pdf', size: 1800000, summary: 'Complete GraphQL schema documentation with query examples and mutation patterns.', status: 'indexed', indexed_at: daysAgo(3), created_at: daysAgo(3) },
  { id: 'd6', folder_id: 'f3', name: 'K8s Deployment Runbook.md', type: 'md', size: 28000, summary: 'Step-by-step guide for Kubernetes deployments, rollbacks, and incident response.', status: 'indexed', indexed_at: daysAgo(20), created_at: daysAgo(20) },
  { id: 'd7', folder_id: 'f4', name: 'Q2 Planning Notes.docx', type: 'docx', size: 156000, summary: 'Engineering team Q2 2026 planning session notes and action items.', status: 'indexed', indexed_at: daysAgo(2), created_at: daysAgo(2) },
  { id: 'd8', folder_id: null, name: 'Performance Optimization Report.txt', type: 'txt', size: 18000, summary: 'Analysis of frontend performance bottlenecks and optimization recommendations.', status: 'indexed', indexed_at: daysAgo(1), created_at: daysAgo(1) },
];

// Initialize DB with defaults
db.defaults({
  conversations: [],
  messages: [],
  prompts: [],
  knowledge_folders: [],
  knowledge_documents: [],
  settings: DEFAULT_SETTINGS,
}).write();

// Seed only when collections are empty
if (db.get('prompts').size().value() === 0) {
  db.set('prompts', SEED_PROMPTS).write();
}
if (db.get('knowledge_folders').size().value() === 0) {
  db.set('knowledge_folders', SEED_FOLDERS).write();
  db.set('knowledge_documents', SEED_DOCUMENTS).write();
}

module.exports = { db, randomUUID };
