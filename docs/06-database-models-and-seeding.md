# 06. Database Models & Seeding

MongoDB persistence is managed via **Mongoose** (`backend/src/config/db.js`), with `strictQuery` enabled (`mongoose.set('strictQuery', true)`).

## Mongoose Schemas (`backend/src/models/`)

### 1. `User` (`User.js`)
Stores admin users for the `/admin` CMS.

| Field | Type | Constraints / Defaults |
| --- | --- | --- |
| `name` | `String` | Required, trimmed |
| `email` | `String` | Required, unique, lowercase, trimmed |
| `passwordHash` | `String` | Required (bcrypt hash) |
| `role` | `String` | Enum `['ADMIN']`, default `'ADMIN'` |
| `timestamps` | `Date` | `createdAt`, `updatedAt` |

### 2. `Project` (`Project.js`)
Stores portfolio case studies displayed on `/` (`featured: true`), `/work`, and `/work/[slug]`.

- **`INDUSTRIES` enum**: `REAL_ESTATE`, `CAFE`, `CLOTHING`, `HEALTHCARE`, `CRM`, `ECOMMERCE`, `OTHER`
- **Embedded `imageSchema`** (`_id: false`): `{ url: String (required, trimmed), publicId: String (default '', trimmed) }`

| Field | Type | Constraints / Defaults |
| --- | --- | --- |
| `title` | `String` | Required, trimmed, maxlength `140` |
| `slug` | `String` | Required, unique, indexed, lowercase, trimmed |
| `industry` | `String` | Required, indexed, enum `INDUSTRIES` |
| `summary` | `String` | Required, trimmed, maxlength `400` |
| `problem` | `String` | Required, trimmed |
| `solution` | `String` | Required, trimmed |
| `result` | `String` | Required, trimmed |
| `coverImage` | `imageSchema` | Required |
| `gallery` | `[imageSchema]` | Default `[]` |
| `techStack` | `[String]` | Default `[]` |
| `liveUrl` | `String` | Default `''`, trimmed |
| `clientName` | `String` | Default `''`, trimmed |
| `year` | `Number` | Default current year |
| `featured` | `Boolean` | Default `false`, indexed |
| `isPublished` | `Boolean` | Default `true`, indexed |
| `isSample` | `Boolean` | Default `true` |
| `order` | `Number` | Default `0` |
| `timestamps` | `Date` | `createdAt`, `updatedAt` |

- **Text Index**: `projectSchema.index({ title: 'text', summary: 'text', clientName: 'text' })`.

### 3. `Enquiry` (`Enquiry.js`)
Stores incoming client leads submitted from `/contact`, the `AiConcierge` booking form, or the Gemini `book_project_enquiry` tool.

- **`ENQUIRY_STATUSES` enum**: `NEW`, `READ`, `REPLIED`, `ARCHIVED`

| Field | Type | Constraints / Defaults |
| --- | --- | --- |
| `name` | `String` | Required, trimmed, maxlength `100` |
| `email` | `String` | Required, lowercase, trimmed |
| `company` | `String` | Default `''`, trimmed, maxlength `120` |
| `budget` | `String` | Required, trimmed, maxlength `60` |
| `service` | `String` | Required, trimmed, maxlength `100` |
| `timing` | `String` | Default `'Flexible'`, trimmed, maxlength `80` |
| `message` | `String` | Required, trimmed, maxlength `2000` |
| `status` | `String` | Enum `ENQUIRY_STATUSES`, default `'NEW'`, indexed |
| `timestamps` | `Date` | `createdAt`, `updatedAt` |

### 4. `Newsletter` (`Newsletter.js`)
Stores Ember Dispatch newsletter subscriber emails.

| Field | Type | Constraints / Defaults |
| --- | --- | --- |
| `email` | `String` | Required, unique, lowercase, trimmed |
| `timestamps` | `Date` | `createdAt`, `updatedAt` |

---

## Database Seeding (`backend/src/seed/seed.js`)

Run `npm run seed` inside `backend/` to execute `src/seed/seed.js`:

1. **Admin User**: Checks for `admin@demo.com`; if missing, hashes `Admin@123` with `bcryptjs` (10 rounds) and creates an `ADMIN` user.
2. **Portfolio Projects**: Upserts 7 projects by `slug` (`Project.findOneAndUpdate(..., { upsert: true })`), including sample case studies such as `aurelia-estates-luxury-real-estate`, `roast-and-ember-artisan-cafe`, `kora-loom-streetwear-ecommerce`, and `pulsegrid-crm-operations-suite`.
3. **Sample Enquiries**: Inserts 2 sample enquiries (`NEW` and `READ`) if the `Enquiry` collection is currently empty.
