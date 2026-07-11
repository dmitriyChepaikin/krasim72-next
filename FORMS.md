# Form submission endpoints

All site forms submit through Next.js API routes that proxy to the original Tilda backend used by [krasim72.ru](https://krasim72.ru).

## Upstream (Tilda)

| Setting | Value |
|---------|-------|
| Endpoint | `POST https://forms.tildacdn.com/procces/` |
| Project ID | `2964585` |
| Forms key | `57212783663da1769487d7000b9c08c2` |
| Content-Type | `application/x-www-form-urlencoded` (JSON forms) or `multipart/form-data` (lead with files) |
| Success response | `{"message":"OK"}` |

Each request includes `formservices[]` IDs, `tildaspec-*` metadata (`formid`, `pageid`, `projectid`, `formskey`, `referer`, `formname`), and mapped field names.

## New site API routes

| Form | Client helper | API route | Tilda form ID | Page ID | Tilda fields |
|------|---------------|-----------|---------------|---------|--------------|
| Callback modal | `submitCallbackForm` | `POST /api/callback` | `form250554998` | `13813003` | `Name`, `Phone` |
| Lead (контакты) | `submitLeadForm(..., 'kontakti')` | `POST /api/lead` | `form261385046` | `15326285` | `Selectbox`, `Name`, `Input`, `Input_2`, `File` |
| Lead (услуги) | `submitLeadForm(..., 'service')` | `POST /api/lead` | `form261855788` | `15503026` | `Selectbox`, `Name`, `Input`, `Input_2`, `File` |
| Cooperation | `submitCooperationForm` | `POST /api/cooperation` | `form261079800` | `14002493` | `Name`, `Phone` |
| Director | `submitDirectorForm` | `POST /api/director` | `form303886745` | `18815649` | `name`, `reason`, `comment` |

### Field mapping (new site → Tilda)

**Callback / Cooperation**

- `name` → `Name`
- `phone` → `Phone`

**Lead**

- `service` → `Selectbox`
- `name` → `Name`
- `contact` → `Input` (phone or email, normalized client-side)
- `description` → `Input_2`
- `file` → `File` (multipart, multiple files appended as `File`)

**Director**

- `name` → `name`
- `reason` → `reason`
- `comment` → `comment`

### Form services (`formservices[]`)

- Callback, cooperation, director, lead (контакты): all three service IDs from the original site
- Lead (услуги): `cb721b951040d0ba77386a7d921a7863` only

## Success messages (from original)

| Form | Message |
|------|---------|
| Callback, lead, cooperation | Спасибо за ваше обращение! Наши менеджеры свяжутся с вами в ближайшее время |
| Director | Спасибо! Ваше сообщение было отправлено руководителю |

## Error handling

- API routes return `{ error: string }` with 4xx/5xx on validation or upstream failure
- Forms show inline `.form-error` alert, keep fields, disable submit while loading
- No `mailto:` fallback

## Local verification

```bash
npm run build
npm run start

# Callback
curl -X POST http://localhost:3000/api/callback \
  -H 'Content-Type: application/json' \
  -d '{"name":"Test","phone":"+7 (999) 111-22-33"}'
```

Expected: `{"message":"OK"}`
