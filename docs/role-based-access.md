# AIR login and role-based access

**Implementation specification.** AIR has exactly two application roles, `student` and `admin`. Both use the same email/password or Google sign-in. Every new account starts as a student. The database assigns the role, and the app reads it after authentication.

## What each role can do

| Action | Student | Admin |
| --- | --- | --- |
| Browse chapters, lessons, questions and search results | Published material | Published material and drafts |
| Edit account settings | Own name and target year | Own name and target year |
| Record progress, bookmarks, study activity and attempts | Own records | Own records under the same ownership rules |
| Read another user's records | Denied | Profiles and test attempts for existing administrative workflows. Other students' progress, bookmarks and study activity stay private. |
| Report a question | Submit and read own reports | Submit own reports and review or resolve reports across accounts |
| Open the CMS, import questions, edit or publish content, manage media | Denied | Allowed |
| Assign or revoke an application role through the app | Denied | Denied. Role changes use the trusted database operation below. |

Signed-out visitors may browse published material and use the existing device-local practice experience. Signing in is required to save account data or submit a report to the shared database. A signed-out visitor has no application role. Keep the sign-in and recovery screens reachable.

## Store every account and keep roles separate

| Database field | Required rule |
| --- | --- |
| `auth.users.id` | Supabase Auth owns the identity and credentials. Use the UUID as the account key for both sign-in methods. |
| `public.profiles.id` | Primary key and foreign key to `auth.users.id`, with `ON DELETE CASCADE`. Each Auth identity has exactly one profile. |
| `public.profiles.role` | Sole authority for the application role. Required, defaults to `student`, and constrained to the exact values `student` and `admin`. |

Separate the two groups by filtering this protected role column. Keep one identity when a student becomes an admin or an admin becomes a student. A repeat login reuses the same row and preserves its role. Use Supabase Auth's UUID when providers are linked. Never merge accounts or assign a role from a matching display name or an email supplied by the browser.

Keep the existing `on_auth_user_created` trigger. It must create the student profile in the same transaction as the Auth identity, including on first Google sign-in. Role fields supplied at signup or in user-editable metadata have no effect. Keep credentials in Supabase Auth. Before rollout, backfill missing profiles as students in a transaction that preserves all existing roles. Verify that zero Auth identities lack a profile and that the student count plus admin count equals the Auth identity count. This records each account once across all logins.

## Enforce access at login and on every protected request

1. **Resolve identity first.** After sign-in or session restoration, load the profile for the current Auth UUID. While loading, keep account data and CMS controls closed. If the profile is missing, invalid, or unreadable, show a retry/sign-out state. Protected database operations must also require a valid stored profile.
2. **Handle account changes immediately.** On logout, expiry, or account switch, clear the previous role, private data and pending requests. Ignore late profile responses belonging to an earlier session. A shared phone must never briefly display the previous user's admin screen or records.
3. **Enforce permissions in Supabase.** Apply row-level security (RLS) and explicit grants to exposed tables. Bind personal records to the authenticated UUID on reads, inserts and updates, including the resulting owner after an update. Limit browser profile updates to `full_name` and `target_year` with column grants. Reserve profile creation, deletion, and writes to `id` or `role` for trusted database operations. [Supabase row security](https://supabase.com/docs/guides/database/postgres/row-level-security) · [Column privileges](https://supabase.com/docs/guides/database/postgres/column-level-security)
4. **Apply the same rule through every entry point.** Protect direct links, database functions, search results, imports, and Storage writes as well as the admin navigation. Draft assets require private storage or access-controlled delivery. Only published assets may have freely accessible URLs. Consult the current stored role for every privileged operation. A demotion must deny the next admin request even if the old tab and its session are still open.
5. **Manage admins out of band.** A trusted project operator appoints the first admin and promotes or demotes later accounts by verified Auth UUID. Record the actor, target UUID, previous role, new role and time alongside the change in the same transaction. Keep server credentials out of the browser. An operator is a deployment responsibility, not a third application role.

## Enforcement points in this repository

- **Database.** `supabase/schema.sql` already defines the two roles, the profile trigger and `private.is_admin()`. Add a migration and update the baseline together. Replace the broad browser profile insert/update grants and policies with trigger-only creation, owner-scoped edits and explicit editable columns. Remove anonymous database report submission and require the reporter's own UUID. Check effective grants and policies on existing installations as well as fresh installs. [Supabase user management](https://supabase.com/docs/guides/auth/managing-user-data)
- **Login and routing.** In `src/contexts/AuthContext.tsx`, replace the synthetic student profile returned after a failed database lookup. Bind loaded roles to the active session. Keep the local role switch in `src/pages/AdminPage.tsx` and `src/pages/ProfilePage.tsx` confined to an explicitly enabled development fixture. Missing production configuration must disable login and admin access.
- **Data access.** Review `src/lib/api.ts` for guest fallbacks. Keep device-local guest activity separate from authenticated account records. If an authenticated save fails, report the failure and offer a retry. Keep all existing student records attached to the same UUID during migration.

## Acceptance checks

Use an isolated Supabase test database with two students and one admin. Check affected rows and stored values as well as the visible UI. A denied read may legitimately return zero rows. All checks below must pass before release.

| Check | Passing result |
| --- | --- |
| New email signup and first Google sign-in | Each newly created Auth UUID has exactly one student profile. Email confirmation follows the project's Auth settings. |
| Repeat login, concurrent callbacks and migration rerun | Each account keeps one profile, the same UUID and the same role. Existing admins and study history survive. |
| Role and profile integrity | The database rejects null or unknown roles, duplicate profile IDs and profiles without a matching Auth identity. Both student and admin browser sessions are denied role writes. |
| Student A and Student B | A can change their own name and save an attempt. B cannot read A's private history, edit A's profile, create records for A or take ownership of A's records. |
| Signed-out access | Published browsing works. The visitor cannot read account data, submit a database report, open the CMS or write shared content. |
| CMS and publishing | The admin can create a draft, upload its media, review it and publish it. Students cannot access draft content or its media before publication. Student CMS writes through the data API leave stored content unchanged. |
| Promotion and demotion | An operator can change a verified account's role and the audit entry is recorded. An unknown UUID or failed audit write leaves the transaction unchanged. Promotion preserves study history. Demotion denies the next privileged operation in an already-open session. |
| Lookup failure, logout and account switch | A failed profile lookup leaves protected access closed. Logout clears private state. Switching from admin to student, including with a delayed profile response, never restores admin access. |
| Production configuration | Missing Auth configuration cannot activate demo admin. Changing a local role setting or signup metadata cannot grant database privileges. |


## Rollout and operation

On an existing AIR database, apply the versioned role migration together with the matching frontend. On a fresh installation, load the baseline schema before seeding content. The two media buckets become private. Older clients using public object URLs must reload the updated frontend. Existing external media links retain the access settings of their own host. Put confidential media in the managed buckets before sharing a draft.

Configure the application's origin and `/profile` return URL in Supabase Auth. Enable email login and, for Google sign-in, register the project's Supabase Auth callback with Google's OAuth client and enable that provider in Supabase. Email verification and password recovery use the project's mail delivery settings.

After the intended administrator has registered, verify their UUID in Supabase Auth. Run the following from a trusted database operator connection, substituting that UUID. The audit records the database login that performed the change. Use an attributable operator login for individual accountability.

```sql
select private.change_account_role('<verified-auth-user-uuid>'::uuid, 'admin');
```

Use `student` in the same operation to revoke admin access. Refreshing the portal updates navigation. Database authorization changes at transaction commit.

For isolated acceptance testing, start a disposable local Supabase project named `air-rbac-stack` on its default loopback ports and load `supabase/schema.sql`. Set `API_URL` and `ANON_KEY` from that local stack's status and run `node scripts/verify-login-roles.mjs`. The script creates synthetic accounts and chapters. It checks email login through Auth and exercises the provider-independent profile trigger with a Google identity fixture. Run `npm test` for the UI, delayed profile responses, recovery view and disabled demo controls.
