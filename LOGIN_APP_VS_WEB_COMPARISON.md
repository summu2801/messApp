# Login: App vs Web – Comparison

## Summary: **Same code, same API**

The **app and web use the same frontend code**. There is no separate “app login” vs “web login”. Both use `Login.jsx` and the same API. So token handling and headers are identical.

---

## Backend expectations (auth)

### Login request

- **URL:** `POST /api/auth/login`
- **Headers:** `Content-Type: application/json` (no `Authorization` needed for login)
- **Body:** `{ "email": "...", "password": "..." }`

### Login response (success)

- **Student:**  
  `{ success: true, message, token, role: "student", student: { ... } }`
- **Munshi:**  
  `{ success: true, message, token, role: "munshi", munshi: { ... } }`

### Protected routes (after login)

- **Header:** `Authorization: Bearer <token>`
- **Middleware:** Reads `req.header('Authorization')`, strips `"Bearer "`, verifies JWT.

---

## Frontend (app and web) – what it does

### Login request (`Login.jsx`)

```js
fetch(`${API_URL}/auth/login`, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ email: email.trim(), password }),
});
```

- Matches backend: method, URL path, headers, body.

### After successful login

- Reads: `data.success`, `data.token`, `data.role`, `data.student` / `data.munshi`.
- Backend sends exactly those fields, so this matches.

### Token storage

- `localStorage.setItem("authToken", data.token)`
- `localStorage.setItem("authRole", role)`
- `localStorage.setItem("authUser", JSON.stringify(authData))`

### Protected API calls (e.g. `StudentDashboard.jsx`, `munshi/api.js`)

- Use: `Authorization: Bearer ${token}` with `token` from `localStorage.getItem('authToken')`.
- Matches what the backend auth middleware expects.

---

## Conclusion

- **API contract:** Login request/response and auth header match between frontend and backend.
- **Token:** Stored once after login and sent as `Authorization: Bearer <token>` on protected calls.
- **App vs web:** Same `Login.jsx` and same API; no difference in “login function” or headers.

So the reason the app “can’t log in existing users” is **not** a mismatch in:
- login payload,
- API headers, or
- how the token is stored and sent.

It is likely one of:

1. **Network:** Request never reaches backend (e.g. Mixed Content, wrong URL, or firewall).
2. **Response handling:** Request fails or returns non-JSON; app shows a generic “Server error” and doesn’t surface the real message.
3. **Storage/redirect:** In the app (Capacitor WebView), `localStorage` or redirect might behave differently so the token or next page load fails.

The next step is to make login **more resilient** (parse JSON safely, show backend/network errors) and ensure the app can reach the backend and get a valid JSON response.

---

## Changes made

1. **Login.jsx**
   - **Safe JSON parse:** Uses `response.text()` then `JSON.parse()` so non-JSON (e.g. HTML error page) doesn’t crash the app.
   - **Token check:** If backend doesn’t return `data.token`, shows a clear message.
   - **Network vs server error:** On `TypeError` / “Failed to fetch”, shows “Network error. Check your connection and that the server is running.” instead of a generic server error.

2. **App vs web**
   - No separate app login; same code and same API. Headers and token handling already match the backend.
