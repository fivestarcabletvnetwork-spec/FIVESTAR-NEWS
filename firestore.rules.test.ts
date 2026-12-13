/**
 * Security Rule Test Suite Specification for Fivestar News Firestore Rules.
 * Covers all "Dirty Dozen" adversarial payloads defined in security_spec.md.
 * Run against Firebase Emulator Suite with @firebase/rules-unit-testing.
 */

export interface DirtyDozenCase {
  id: number;
  name: string;
  collectionPath: string;
  actor: 'anonymous' | 'reader' | 'unverified_admin_spoof' | 'reporter' | 'admin';
  operation: 'create' | 'update' | 'get' | 'list';
  payload?: Record<string, unknown>;
  expected: 'PERMISSION_DENIED';
}

export const DIRTY_DOZEN_CASES: DirtyDozenCase[] = [
  {
    id: 1,
    name: 'Self-Assigned Admin Escalation',
    collectionPath: '/admins/reader_uid',
    actor: 'reader',
    operation: 'create',
    payload: { uid: 'reader_uid', displayName: 'Attacker', createdAt: 'SERVER_TIMESTAMP' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 2,
    name: 'Self-Assigned Reporter Escalation',
    collectionPath: '/reporters/reader_uid',
    actor: 'reader',
    operation: 'create',
    payload: { uid: 'reader_uid', displayName: 'Fake Reporter', districtId: 'porbandar', status: 'active' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 3,
    name: 'Unverified Admin Email Spoof',
    collectionPath: '/articles/spoof_article_1',
    actor: 'unverified_admin_spoof',
    operation: 'create',
    payload: { status: 'published', isBreaking: true },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 4,
    name: 'Reporter Self-Publishing Without Admin Approval',
    collectionPath: '/articles/reporter_self_pub',
    actor: 'reporter',
    operation: 'create',
    payload: { status: 'published', isBreaking: false },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 5,
    name: 'Author Identity Spoofing',
    collectionPath: '/articles/spoof_author_1',
    actor: 'reporter',
    operation: 'create',
    payload: { authorId: 'victim_uid', status: 'draft' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 6,
    name: 'Shadow Ghost Field Injection',
    collectionPath: '/articles/shadow_field_1',
    actor: 'reporter',
    operation: 'create',
    payload: { status: 'draft', isVerified: true },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 7,
    name: 'Oversized String Resource Poisoning',
    collectionPath: '/articles/oversize_1',
    actor: 'admin',
    operation: 'create',
    payload: { titleGu: 'X'.repeat(5000) },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 8,
    name: 'Invalid Document ID Poisoning',
    collectionPath: '/articles/bad..id$$$',
    actor: 'admin',
    operation: 'create',
    payload: { status: 'draft' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 9,
    name: 'Client Timestamp Forgery',
    collectionPath: '/citizen_tips/forged_ts_1',
    actor: 'reader',
    operation: 'create',
    payload: { createdAt: '2020-01-01T00:00:00Z' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 10,
    name: 'Immutable Field Tampering on Update',
    collectionPath: '/articles/draft_1',
    actor: 'reporter',
    operation: 'update',
    payload: { authorId: 'another_uid' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 11,
    name: 'PII Scraping on Ad Inquiries',
    collectionPath: '/ad_inquiries/other_user_inquiry',
    actor: 'reader',
    operation: 'get',
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 12,
    name: 'Anonymous Draft Article Scraping',
    collectionPath: '/articles',
    actor: 'anonymous',
    operation: 'list',
    expected: 'PERMISSION_DENIED',
  },
];
