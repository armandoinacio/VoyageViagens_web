# Auth-Gated App Testing Playbook (VoyageViagens)

## Step 1: Create Test User & Session via Mongo
```bash
mongosh --eval "
use('test_database');
var userId = 'test-user-' + Date.now();
var sessionToken = 'test_session_' + Date.now();
db.users.insertOne({
  user_id: userId,
  email: 'test.user.' + Date.now() + '@example.com',
  name: 'Test User',
  picture: 'https://via.placeholder.com/150',
  provider: 'google',
  created_at: new Date()
});
db.user_sessions.insertOne({
  user_id: userId,
  session_token: sessionToken,
  expires_at: new Date(Date.now() + 7*24*60*60*1000),
  created_at: new Date()
});
print('Session token: ' + sessionToken);
print('User ID: ' + userId);
"
```

## Step 2: Test /api/auth/me
```bash
curl -H "Authorization: Bearer YOUR_TOKEN" $REACT_APP_BACKEND_URL/api/auth/me
```

## Step 3: Browser test (Playwright)
```js
await page.context.add_cookies([{
    "name": "session_token",
    "value": "YOUR_TOKEN",
    "domain": "voyage-travels.preview.emergentagent.com",
    "path": "/",
    "httpOnly": true,
    "secure": true,
    "sameSite": "None"
}]);
```

## JWT path (no mongosh needed)
POST /api/auth/register with {email, password, name} -> returns JWT. Use as bearer.
