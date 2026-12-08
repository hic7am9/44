# Project memory

## Product intent & audience

- Property/apartment rental management app (شقق وإيجارات), imported from GitHub (`hic7ha9/43`) into the workspace.
- Core features: dashboard, booking calendar, guests page, team members plus cleaning staff and technicians, daily/monthly reports, WhatsApp bookings, iCal calendar sync, bilingual Arabic/English with dark mode.
- Audience: rental property managers/owners handling bookings, staff, and operations.

## Brand personality & voice

- Bilingual UI (Arabic/English); user communicates in Arabic — respond in Arabic.
- User values creativity and polished, feature-rich solutions ("أريد إبداعاً في التطبيق").

## Visual design & UX direction

- Dark mode supported; bilingual AR/EN implies RTL/LTR layout handling.
- Top-bar account switcher for multi-account users; last choice persisted.
- Switcher shown to anyone with >1 account: owners who also operate for others, or hosts for multiple owners.
- Accounts list is inclusive: user's own primary account first ("مالك — حسابي الأساسي", distinct home icon), then host accounts ("مضيف"). Settings section "حساباتي كمضيف" mirrors this.
- When viewing all accounts, each property carries an owner-name badge; user's own properties get badge "حسابي".
- Notifications show clear success/failure feedback on actions (e.g. accepting/declining invitations) — silent failures are to be avoided.

## Decisions, constraints & rationale

- Stack: Vite + React + TypeScript; Supabase backend (tables + edge functions: `export-ical`, `sync-ical`, `send-invite-email`).
- Multi-owner host system: hosts accept invitations from owners and view all properties in one place; now **inclusive of the user's own primary account** — a user can be both an owner and an operator for other owners.
- Filtering fixed so "all accounts combined" includes the user's own apartments (previously depended only on `visibleOwnerIds`); selecting a specific account shows only that one. Self-account deduplicated if returned by the accounts function.
- Owners who don't work with anyone are unaffected (no switcher shown).
- Invitation accept/decline bug fixed: legacy invitations without expiry were treated as expired with no feedback; actions now apply immediately and permissions/owner data refresh without reload.
- Provider order: AuthProvider wraps AppProvider; a past diagnostics error was a stale hot-update, not code.
- Type-check and production build verified passing after changes.
- Git clone blocked; repo loaded via archive extraction into workspace root.

## Open questions & assumptions

- RTL behavior for Arabic not yet verified in UI code.
- Verify multi-account filtering under load with many hosts/owners.
- Preference for persisted switcher choice (localStorage vs Supabase profile) assumed handled — confirm with user if issues arise.