# Security Specification (`contact_messages`)

## 1. Data Invariants
- Every document under `/contact_messages/{messageId}` must have a valid alphanumeric/hyphen/underscore `messageId` (1-128 characters, matching `^[a-zA-Z0-9_\-]+$`).
- Public visitors may ONLY `create` documents with exact keys (`name`, `email`, `projectType`, `message`, `status`, `createdAt`), initial `status == 'new'`, and `createdAt == request.time`.
- Visitors may NEVER `get`, `list`, `update`, or `delete` any contact message (strict PII isolation: `email`, `name`, `message`).
- Only the verified owner (`request.auth.token.email == 'insistigator@gmail.com' && request.auth.token.email_verified == true`) may `get`, `list`, `update` (`status` only, with `createdAt` immutable), or `delete` inquiries.

## 2. The "Dirty Dozen" Payloads (Expected: `PERMISSION_DENIED`)
1. Unauthenticated `get` on `/contact_messages/msg-1` -> Denied (PII protection).
2. Unauthenticated `list` on `/contact_messages` -> Denied (prevents inquiry scraping).
3. Signed-in non-admin user (`other@example.com`, verified) attempting `list` or `get` -> Denied.
4. Admin email spoofing (`insistigator@gmail.com` with `email_verified: false`) attempting `read` -> Denied.
5. Shadow field injection on `create`: adding `"isVerified": true` or `"role": "admin"` -> Denied (`hasOnly`).
6. Initial status shortcutting on `create`: submitting `status: "read"` or `"archived"` -> Denied (`status == 'new'`).
7. Timestamp spoofing on `create`: submitting a client-supplied `Date` instead of `request.time` -> Denied (`createdAt == request.time`).
8. Invalid `messageId` path poisoning on `create`: e.g. 200-char ID or invalid characters (`msg$1`) -> Denied (`isValidId`).
9. Oversized payload on `create`: `message` > 5000 chars or `name` > 100 chars -> Denied (`.size()` limits).
10. Invalid email format on `create`: `"not-an-email"` -> Denied (`matches`).
11. Invalid `projectType` enum value on `create`: `"Arbitrary String"` -> Denied (`in [...]`).
12. Owner update attempting to mutate immutable fields (`name`, `email`, `message`, `createdAt`) or inject ghost keys -> Denied (`affectedKeys().hasOnly(['status'])` and `createdAt == existing().createdAt`).
