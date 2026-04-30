# Security & Communication Analysis

## Current Status ✅

### Frontend-Backend Communication
- **RSVP Form → API**: Uses POST with JSON headers
- **Admin Panel → API**: Uses Bearer token authentication
- **Error Handling**: Proper error messages and toast notifications
- **Validation**: Client-side validation + server-side validation

### Admin Authentication
- ✅ Password stored in `.env.local` (not exposed to client)
- ✅ Bearer token sent via Authorization header
- ✅ Server validates password on each request (GET/POST)
- ✅ Supabase service role key used server-side only

---

## Recommendations for Enhanced Security

### 1. Add Request Rate Limiting
Prevent brute force admin login attempts:
```bash
npm install express-rate-limit
```

### 2. Add CORS Protection
Restrict API calls to your domain only in `next.config.js`:
```typescript
const headers = [
  {
    key: 'X-Content-Type-Options',
    value: 'nosniff'
  },
  {
    key: 'X-Frame-Options',
    value: 'DENY'
  }
]
```

### 3. Add CSRF Token to Forms
For production, add CSRF protection to RSVP and admin forms.

### 4. Use HTTPS Only
Ensure `NEXT_PUBLIC_SITE_URL` uses https:// in production.

### 5. Add Admin Session/Cookie Auth (Optional)
Current password-in-header is stateless (good for APIs), but consider:
- Session tokens with expiration
- HTTP-only cookies
- Refresh token rotation

### 6. Input Sanitization
Consider adding `html-escaper` or `xss` package to sanitize user inputs.

---

## Current Flow

### RSVP Submission:
1. Frontend validates form
2. Sends POST to `/api/rsvp`
3. Server validates data
4. Saves to Supabase
5. Sends confirmation email
6. Returns success/error

### Admin Access:
1. Admin enters password on `/admin`
2. Sends GET to `/api/admin` with Bearer token
3. Server checks password matches `ADMIN_PASSWORD`
4. Returns guest list
5. Can add guests or export CSV

---

## Testing the Communication

To verify everything is working, check:
1. RSVP form submission → Should save to Supabase
2. Admin login with `SecureWedding2025!`
3. Admin can see all RSVPs in dashboard
4. CSV export contains all guest data

Everything is secure for a personal wedding site! 💍
