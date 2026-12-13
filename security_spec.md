# Fivestar News Firestore Security Specification

## 1. Data Invariants
1. **Default Deny**: All unmatched paths are denied for both reads and writes.
2. **Verified Identity**: All authenticated writes require `request.auth != null && request.auth.token.email_verified == true`.
3. **RBAC Hierarchy**:
   - **Bootstrapped Admin**: `request.auth.token.email == 'fivestarcabletvnetwork@gmail.com' && request.auth.token.email_verified == true` OR `exists(/databases/$(database)/documents/admins/$(request.auth.uid))`.
   - **Active Reporter**: `exists(/databases/$(database)/documents/reporters/$(request.auth.uid)) && get(/databases/$(database)/documents/reporters/$(request.auth.uid)).data.status == 'active'`.
4. **Article Editorial Workflow**:
   - Public readers may `get` or `list` only articles with `status == 'published'`.
   - Active Reporters can create articles only with `status == 'draft'` and `authorId == request.auth.uid`; they cannot self-publish or modify another author's story.
   - Admins can publish, edit, archive, or delete any article.
   - `createdAt` and `authorId` are immutable after creation; `createdAt` and `updatedAt` must equal `request.time`.
5. **PII Isolation**:
   - `ad_inquiries` contain phone numbers and business contact details; `get` and `list` are strictly restricted to the inquiry owner (`resource.data.authorId == request.auth.uid`) or an Admin.
   - `users/{userId}/bookmarks/{articleId}` is strictly restricted to `request.auth.uid == userId`.
6. **Terminal State Locking**:
   - Once `citizen_tips.status == 'published'` or `ad_inquiries.status == 'closed'`, non-admin updates are blocked.

## 2. The "Dirty Dozen" Adversarial Payloads
1. **Self-Assigned Admin Escalation**: Non-admin attempts `setDoc(/admins/{uid}, { uid, displayName, createdAt })` -> `PERMISSION_DENIED`.
2. **Self-Assigned Reporter Escalation**: Non-admin attempts `setDoc(/reporters/{uid}, { ..., status: 'active' })` -> `PERMISSION_DENIED`.
3. **Unverified Admin Email Spoof**: Token has admin email with `email_verified: false` -> `PERMISSION_DENIED`.
4. **Reporter Self-Publishing**: Active reporter creates `/articles/{id}` with `status: 'published'` instead of `'draft'` -> `PERMISSION_DENIED`.
5. **Author Identity Spoofing**: Reporter creates `/articles/{id}` with `authorId: 'other-uid'` -> `PERMISSION_DENIED`.
6. **Shadow Ghost Field Injection**: Reporter creates or updates `/articles/{id}` with extra undocumented field `isVerified: true` -> `PERMISSION_DENIED`.
7. **Oversized String Resource Poisoning**: Client writes `titleGu` with 5,000 characters (> 240 max) -> `PERMISSION_DENIED`.
8. **ID Poisoning**: Client writes `/articles/invalid..id$$$long` failing `isValidId()` -> `PERMISSION_DENIED`.
9. **Client Timestamp Forgery**: Client sets `createdAt` to a past timestamp instead of `request.time` -> `PERMISSION_DENIED`.
10. **Immutable Field Tampering**: Reporter updates an article attempting to alter `authorId` or `createdAt` -> `PERMISSION_DENIED`.
11. **PII Scraping on Ad Inquiries**: Signed-in non-admin runs `list` or `get` on another user's `/ad_inquiries/{id}` -> `PERMISSION_DENIED`.
12. **Draft Article Scraping**: Unauthenticated user queries `/articles` without `status == 'published'` filter -> `PERMISSION_DENIED`.
