# Security Specification for Aqua Crisis App

## 1. Data Invariants
- A private commitment MUST contain `fullName` (string, max 100 chars), `email` (string, max 100 chars), `supportType` (string), and `createdAt` (ISO string).
- Optional private fields: `phone` (max 30 chars), `city` (max 80 chars), `amount` (number >= 0), `message` (max 500 chars), `userId` (must match the signed-in UID).
- Email, phone, and userId MUST NOT appear on the public website, in `/api/commitments`, or in the `publicPledges` collection.
- Public pledges MAY contain only: `fullName`, `city`, `supportType`, `amount`, `message`, `createdAt`.
- Private commitments can be created by the app but cannot be read, modified, or deleted by clients. Project owners view them in Firebase Console.
- Public pledges can be read by anyone (advocates wall) and created by the app. They cannot be updated or deleted by clients.

## 2. Secrets
- Never commit `.env`, `.env.local`, `firebase-applet-config.json`, service-account JSON, or PEM/key files.
- `GEMINI_API_KEY` is server-only. Do not prefix it with `VITE_`.
- Firebase web API keys are expected in the frontend bundle. Protect user data with Firestore rules and HTTP-referrer restrictions, not by committing a config JSON file.

## 3. The "Dirty Dozen" Threat Payloads
1. **Unbounded String Overflow**: `fullName` with 50,000 characters to bloat storage.
2. **Missing Required Fields**: Payload without `fullName` or `email`.
3. **Invalid Email Format**: Malformed email string bypassing validation.
4. **Junk Field Injection**: Adding shadow fields like `isAdmin: true` or `verified: true`.
5. **ID Poisoning**: Creating document ID with invalid characters or excessive length (e.g., >128 chars or special shell chars).
6. **Negative or Invalid Amount**: `amount` set to negative numbers or string types.
7. **Type Spoofing**: Sending boolean or list for `fullName` field.
8. **Malicious Message Injection**: `message` with over 500 characters or HTML script tags.
9. **Unauthorized Update Attack**: Attempting to overwrite an existing pledge message or amount.
10. **Unauthorized Delete Attack**: Attempting to delete someone else's pledge record.
11. **Spoofed User ID**: Setting `userId` to another user's UID.
12. **Contact Data Leak**: Reading `/commitments` or `/api/commitments` to harvest emails and phone numbers.

## 4. Security Rules Design Matrix
- Default deny all paths: `match /{document=**} { allow read, write: if false; }`
- Collection `/commitments/{commitmentId}`:
  - `allow read`: Denied for clients (`if false`). Console/admin only.
  - `allow create`: Allowed if `isValidId(commitmentId)` and `isValidCommitment(request.resource.data)`.
  - `allow update, delete`: Disabled.
- Collection `/publicPledges/{pledgeId}`:
  - `allow read`: Public (`if true`).
  - `allow create`: Allowed if payload has no `email`, `phone`, or `userId`.
  - `allow update, delete`: Disabled.
