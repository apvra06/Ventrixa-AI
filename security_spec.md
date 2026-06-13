# Security Specification & Test-Driven Design (Phase 0)

This security specification establishes a defense-in-depth security model for **Ventrixa AI**'s Cloud Firestore database.

## 1. Data Invariants

1. **User Identity Invariant**: A user's profile document under `/users/{userId}` can only be read, created, or updated by the authenticated user whose `request.auth.uid` strictly matches `userId`.
2. **Scan Ownership Invariant**: A resume scan history item under `/users/{userId}/scans/{scanId}` belongs entirely to `userId`. No other user can read, list, update, or delete this document.
3. **Immutability of Key Fields**: Once created, `userId` and `createdAt` must be completely final and immutable. They cannot be altered on update.
4. **Temporal Integrity**: All created and updated document timestamps must match the server-generated `request.time` exactly. No client-supplied clock shifts are accepted.
5. **Structural Completeness**: Every resume scan item must specify a complete list of required keys (exact count matches, strict type constraints, and length constraints to block Denial of Wallet/Buffer Poisoning).

---

## 2. The "Dirty Dozen" Attack Payloads

These 12 malicious payloads are engineered to test our Firestore rules and prove they are highly secure.

### Attack 1: User Profile Spoofing
*   **Target**: `/users/legit_user_123`
*   **Payload**: `{"userId": "another_user_456", "email": "hacker@domain.com", "displayName": "Spoofed Profile"}`
*   **Vulnerability Tested**: Attempt to register a profile document belonging to another authenticated UID.
*   **Expectation**: `PERMISSION_DENIED`

### Attack 2: Scan Poisoning via Massive ID String
*   **Target**: `/users/legit_uid/scans/A_SUPER_LONG_JUNK_ID_THAT_EXCEEDS_128_CHARACTERS_TO_POISON_RESOURCES_AND_CAUSE_DENIAL_OF_WALLET_CHARACTERS_TO_POISON_RESOURCES`
*   **Payload**: Standard valid scan payload.
*   **Vulnerability Tested**: ID Poisoning / Denial of Wallet via massive document keys.
*   **Expectation**: `PERMISSION_DENIED`

### Attack 3: Shadow field injection (Ghost Fields)
*   **Target**: `/users/legit_uid`
*   **Payload**: `{"userId": "legit_uid", "email": "user@gmail.com", "displayName": "User", "isAdmin": true, "extraShadowField": "ignored_key"}`
*   **Vulnerability Tested**: Bypassing size constraints on creation by injecting rogue keys like "isAdmin".
*   **Expectation**: `PERMISSION_DENIED`

### Attack 4: Unauthorized Scan Enumeration / Scraper
*   **Target**: `/users/victim_user_uid/scans` (List Query)
*   **Payload**: Query all scans without specifying the current user's owner UID filters.
*   **Vulnerability Tested**: Query scraping and bypass of client logic rules.
*   **Expectation**: `PERMISSION_DENIED`

### Attack 5: Unverified Account Writes
*   **Target**: `/users/legit_uid/scans/scan_abc`
*   **Payload**: Creation of a scan document while `request.auth.token.email_verified` is `false`.
*   **Vulnerability Tested**: Privilege escalation by spam accounts or automated bot networks without email authentication.
*   **Expectation**: `PERMISSION_DENIED`

### Attack 6: Mutable Creator ID Tampering
*   **Target**: `/users/legit_uid/scans/scan_xyz` (Update Operation)
*   **Payload**: `{"id": "scan_xyz", "userId": "attacker_uid", "fileName": "resume.pdf", "atsScore": 99}`
*   **Vulnerability Tested**: Mutating immutable fields (`userId` or `id`) after document creation.
*   **Expectation**: `PERMISSION_DENIED`

### Attack 7: Temporal Clock Inflation Simulation
*   **Target**: `/users/legit_uid/scans/scan_xyz` (Create Operation)
*   **Payload**: Includes `createdAt: "2035-12-31T23:59:59Z"`.
*   **Vulnerability Tested**: Client fabricating historical or forward timestamps to bypass audit trials.
*   **Expectation**: `PERMISSION_DENIED`

### Attack 8: Extreme Buffer Allocation Poisoning
*   **Target**: `/users/legit_uid/scans/scan_xyz`
*   **Payload**: `{"fileName": "A_RESUME_NAME_THAT_IS_A_10MB_REPEATING_STRING_TO_ATTACK_BUFFER_PARSERS_A_RESUME_NAME_THAT_IS_A_10MB_REPEATING_STRING_TO_ATTACK_BUFFER_PARSERS..."}`
*   **Vulnerability Tested**: Denial of Wallet via extremely long text fields.
*   **Expectation**: `PERMISSION_DENIED`

### Attack 9: Self-Assigned Role Elevation
*   **Target**: `/users/legit_uid` (Update Operation)
*   **Payload**: `{"role": "administrator"}` or `{"isAdmin": true}`
*   **Vulnerability Tested**: Modifying privilege flags on user profiles.
*   **Expectation**: `PERMISSION_DENIED`

### Attack 10: Sibling Document Bypass / Cross-User Leak
*   **Target**: `/users/hacker_uid/scans/scan_abc` (Retrieval)
*   **Payload**: Read a scan belonging to `victim_uid`'s path.
*   **Vulnerability Tested**: Attempting to read another user's scan by referencing it.
*   **Expectation**: `PERMISSION_DENIED`

### Attack 11: Non-Owner Deletion Attack
*   **Target**: `/users/victim_uid/scans/scan_abc` (Delete)
*   **Payload**: Delete statement executed by `hacker_uid`.
*   **Vulnerability Tested**: Destruction of external candidate records.
*   **Expectation**: `PERMISSION_DENIED`

### Attack 12: Empty / Invalid DataType Array Attack
*   **Target**: `/users/legit_uid/scans/scan_abc`
*   **Payload**: Includes a keyword text block containing integers instead of strings, e.g., `matchedKeywords: [123, 456]`.
*   **Vulnerability Tested**: Array payload type-poisoning.
*   **Expectation**: `PERMISSION_DENIED`

---

## 3. Test Runner Definition (`firestore.rules.test.ts`)

A test framework is specified here to assert these constraints during CI validation.

```ts
import { assertFails, assertSucceeds, initializeTestEnvironment } from "@firebase/rules-unit-testing";

describe("Ventrixa AI - Firestore Zero-Trust Rules Suite", () => {
  let testEnv;

  beforeAll(async () => {
    testEnv = await initializeTestEnvironment({
      projectId: "youthful-rain-2f4nj",
      firestore: {
        rules: require("fs").readFileSync("firestore.rules", "utf8")
      }
    });
  });

  afterAll(async () => {
    await testEnv.cleanup();
  });

  it("Attack 1: Rejects user profile registration with mismatching UID", async () => {
    const unownedDb = testEnv.authenticatedContext("hacker_uid").firestore();
    await assertFails(
      unownedDb.doc("users/victim_uid").set({
        userId: "victim_uid",
        email: "victim@domain.com",
        displayName: "Victim User"
      })
    );
  });

  it("Attack 2: Rejects scan creation with excessively long IDs", async () => {
    const db = testEnv.authenticatedContext("user_abc", { email_verified: true }).firestore();
    const toxicId = "A".repeat(150);
    await assertFails(
      db.doc(`users/user_abc/scans/${toxicId}`).set({
        id: toxicId,
        userId: "user_abc",
        fileName: "resume.pdf",
        timestamp: new Date().toISOString(),
        atsScore: 85,
        analysisResult: {}
      })
    );
  });

  it("Attack 4: Blocks unauthenticated list query on scans", async () => {
    const publicDb = testEnv.unauthenticatedContext().firestore();
    await assertFails(publicDb.collection("users/victim_uid/scans").get());
  });

  it("Attack 5: Rejects writes from unverified email accounts", async () => {
    const unverifiedDb = testEnv.authenticatedContext("user_abc", { email_verified: false }).firestore();
    await assertFails(
      unverifiedDb.doc("users/user_abc/scans/scan_1").set({
        id: "scan_1",
        userId: "user_abc",
        fileName: "resume.pdf",
        timestamp: new Date().toISOString(),
        atsScore: 85,
        analysisResult: {}
      })
    );
  });
});
```
