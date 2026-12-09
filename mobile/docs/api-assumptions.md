# API assumptions (M1)

The contract is `backend-gap` §1 (NEX-42). The shapes below are **not fully
defined there**. The mock API (`lib/core/network/mock_api_adapter.dart`,
fixtures in `assets/mock/`) uses the smallest shape that seemed sensible.
Morgan settles these with backend; the app changes only if the answer differs.

| # | Endpoint / field | Assumption in the mock | Why it is needed |
|---|---|---|---|
| A1 | Error body | `{code, message}` on every 4xx/5xx. `code` is UPPER_SNAKE. The app also accepts `{message}` alone (today's backend). | Typed error mapping. |
| A2 | Error codes used | `INVALID_CREDENTIALS` (401 login), `UNAUTHORIZED` (401), `REFRESH_REVOKED` (401 refresh), `NOT_FOUND` (404), `CERT_NOT_ISSUED` (404), `CONFIRM_REQUIRED` (422), `ALREADY_RESPONDED` (409), `REQUEST_FULL` (409), `NOT_ELIGIBLE_COOLDOWN` (422), `NO_ACTIVE_RESPONSE` (409 cancel), `VALIDATION_ERROR` (422), `FIELD_NOT_EDITABLE` (422 `PUT /users/me`). | The contract says "409/422 with a reason code" but does not list the codes. |
| A3 | `POST /auth/login` → `user` | `{id, name, email, role, blood_group}` | Contract says only `user`. |
| A4 | Authenticated request list | `GET /api/requests?mine=1` (contract offers this or `/api/me/requests`; the mock answers both). | Pick one. |
| A5 | `my_state` | `{code, reason, eligible_on}`; `code` ∈ `can_respond, responded, not_eligible, closed, full`. `reason` is a short code (e.g. `COOLDOWN`), never free-text health data. Unknown codes are tolerated. | Contract lists codes but not `reason` values. |
| A6 | `my_response` on detail | `{id, status, created_at}` or `null`. | Not specified. |
| A7 | `POST /requests/:id/respond` → `{response}` | `response = {id, request_id, status, created_at, status_changed_at}`, HTTP 201. | Not specified. |
| A8 | `POST /requests/:id/response/cancel` → `{response}` | Same as A7 plus `late_cancel`. | Not specified. |
| A9 | `GET /me/responses` item `request` | `{id, hospital, group, units, urgency, required_date, status}`. | Contract says `request:{…}`. |
| A10 | `GET /me/history` items | `{id, source, venue, date, status, rejection_reason}`; `id` uses the same `don_N` prefix as certificates; `date` is `YYYY-MM-DD`. `badges` are string slugs. | Item fields not listed. |
| A11 | `GET /me/certificates` | `type` ∈ `donation, request_response, camp`. Pending camp entries have `mime: null, size: null, verified: false`. | `type` values not listed. |
| A12 | `GET /me/certificates/:id/file` errors | JSON error body (A1) even though success is binary. | The app decodes byte error bodies. |
| A13 | Notification preferences | `quiet_start`/`quiet_end` as `HH:mm`; `unavailable_until` as `YYYY-MM-DD` or `null`. `PUT` returns the saved object. | Formats not specified. |
| A14 | `GET/PUT /users/me` | Response = A3 user plus `phone, department, last_donation_date, badges`. `PUT` accepts only `name, phone, department`; other fields → 422 `FIELD_NOT_EDITABLE`. | Contract says "—". |
| A15 | Dates | Timestamps are ISO-8601 with offset; date-only fields are `YYYY-MM-DD`. | Not specified. |
