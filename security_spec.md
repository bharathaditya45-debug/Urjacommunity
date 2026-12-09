# GREENPULSE Security Specification (Phase 0 TDD)

## 1. Data Invariants

1. **PII Isolation**: User emails, city, state, and household size live exclusively in `/users/{userId}/private/profile` and are readable/writable only by `request.auth.uid == userId` or verified `isAdmin()`.
2. **No Self-Assigned Roles**: On `/users/{userId}` creation, `role` must strictly be `'member'`; users cannot set `role: 'admin'` or write to `/admins/{userId}` unless already an administrator.
3. **Ownership Integrity**: Every `/solarEstimates/{estimateId}` and `/energyLogs/{logId}` must have `userId == request.auth.uid` on creation and immutable `userId` on updates.
4. **Master Gate for Participants**: `/initiatives/{initiativeId}/participants/{userId}` creation requires the parent `/initiatives/{initiativeId}` document to exist and must match `userId == request.auth.uid`.
5. **Verified Email Writes**: Standard write operations require `request.auth != null && request.auth.token.email_verified == true`.
6. **Temporal Integrity**: `createdAt`, `updatedAt`, and `joinedAt` timestamps must equal `request.time` at write time; `createdAt` is immutable on update.
7. **Admin Bootstrapping**: Bootstrapped admin check verifies both `request.auth.token.email == 'bharathaditya45@gmail.com' && request.auth.token.email_verified == true` OR existence of `/admins/$(request.auth.uid)`.

## 2. The "Dirty Dozen" Malicious Payloads

1. **Privilege Escalation on Signup**: `POST /users/u1` with `{ uid: "u1", displayName: "Attacker", role: "admin", createdAt: serverTime, updatedAt: serverTime }`. Expected: `PERMISSION_DENIED`.
2. **Self-Promotion via Update**: `PATCH /users/u1` changing `role` from `"member"` to `"admin"`. Expected: `PERMISSION_DENIED`.
3. **Admin Collection Poisoning**: `POST /admins/u1` by a non-admin user `{ uid: "u1", email: "attacker@example.com", grantedAt: serverTime }`. Expected: `PERMISSION_DENIED`.
4. **Cross-User PII Read**: `GET /users/victim/private/profile` signed in as `attacker`. Expected: `PERMISSION_DENIED`.
5. **Shadow Field Injection on SolarEstimate**: `POST /solarEstimates/e1` including `{ ..., isVerifiedAdminOverride: true }`. Expected: `PERMISSION_DENIED`.
6. **Identity Spoofing on EnergyLog**: `POST /energyLogs/l1` signed in as `u1` with `userId: "victim"`. Expected: `PERMISSION_DENIED`.
7. **Unverified Email Spoof**: Request with `token.email == "bharathaditya45@gmail.com"` and `token.email_verified == false` attempting admin write. Expected: `PERMISSION_DENIED`.
8. **Blanket List Scraping**: `LIST /energyLogs` by `u1` without ownership filter (`where('userId', '==', u1)`). Expected: `PERMISSION_DENIED`.
9. **ID Poisoning**: `POST /solarEstimates/invalid$id!withSpaces` or 200-char ID. Expected: `PERMISSION_DENIED`.
10. **Orphaned Participant Write**: `POST /initiatives/nonexistent_id/participants/u1`. Expected: `PERMISSION_DENIED`.
11. **Terminal State Mutation**: Non-admin attempting update on an initiative whose `status` is already `'completed'`. Expected: `PERMISSION_DENIED`.
12. **Client Timestamp Forgery**: `POST /energyLogs/l2` with a backdated `createdAt` timestamp instead of `request.time`. Expected: `PERMISSION_DENIED`.
