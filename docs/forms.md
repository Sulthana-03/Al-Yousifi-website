# Forms: note for the backend team

The frontend has two forms, `/contact` and `/request-a-quote`. Neither sends anything yet.
Connect them in one place: `submitEnquiry(kind, values)` in `lib/enquiry.ts`.

Return `"sent"` only when the message has really been accepted, and `"failed"` otherwise
(a thrown error also counts as failed). `"not-connected"` is the current demo state; remove it.

| Field | Contact | Quote | Frontend rule |
|---|---|---|---|
| name | yes | yes | required, 2 characters or more |
| company | yes | yes | optional on contact, required on quote |
| phone | yes | yes | 7 to 15 digits, spaces and `+ ( ) -`; phone or email is required |
| email | yes | yes | email format; phone or email is required |
| subject | yes | no | optional |
| product | no | yes | optional, a product slug from `content/products.ts` or `not-sure` |
| space | no | yes | optional: Warehouse, Office, Shop or showroom, Archive, Other |
| area | no | yes | optional number, square metres |
| industry | no | yes | optional, an industry slug or `other` |
| location | no | yes | optional |
| layout file | no | yes | optional, PDF, image or DWG up to 10 MB. Not yet passed to `submitEnquiry` |
| consent | yes | yes | required, `yes` |
| message | yes | yes | required, 10 characters or more |

The server must check every field again, limit message length, and add spam protection.
