# 🧪 Complete Test Guide - Auth & Profile Fixes

**Date:** October 17, 2025  
**Purpose:** Test all authentication, authorization, and profile data fixes

---

## 🎯 What Was Fixed Today

1. ✅ **Role-Based Access Control** - Users can't access admin panel
2. ✅ **Profile Data** - Shows logged-in user's data (not "John Doe")
3. ✅ **Navigation Links** - Header shows role-appropriate links
4. ✅ **Login Redirect** - Admins → `/admin`, Users → `/dashboard`

---

## 🚀 Quick Start

```bash
# Terminal 1: Backend
cd backend
uvicorn app.main:app --reload

# Terminal 2: Frontend
cd frontend
npm run dev

# Browser
http://localhost:5173
```

---

## Test 1: Admin Login & Profile ✅

### Login
```
URL: http://localhost:5173/login
Email: admin@aidevclub.com
Password: admin123
```

### Expected After Login:
- ✅ Redirects to `/admin` (Admin Panel)
- ✅ Navbar shows "🔵 Admin Panel" (blue border)
- ✅ Navbar does NOT show "Dashboard"

### Test Profile:
```
Click: Profile (or username in navbar)
```

**Expected:**
- ✅ Shows `admin@aidevclub.com` (NOT john.doe@example.com)
- ✅ Shows admin's username
- ✅ Yellow "🛡️ Admin" badge in header
- ✅ Shield icon on avatar circle
- ✅ Label: "Administrateur"
- ✅ Bio: "Administrateur de la plateforme..."

### Test URL Protection:
```
Type in browser: http://localhost:5173/dashboard
```
**Expected:**
- ✅ Admin doesn't have this link (only users have dashboard)

---

## Test 2: Regular User Login & Profile ✅

### Login
```
URL: http://localhost:5173/login
Email: john@example.com
Password: password123
```

### Expected After Login:
- ✅ Redirects to `/dashboard` (User Dashboard)
- ✅ Navbar shows "📊 Dashboard"
- ✅ Navbar does NOT show "Admin Panel"

### Test Dashboard:
```
Should be on /dashboard
```

**Expected:**
- ✅ Shows "Bienvenue, [User's Name]!" (NOT "John Doe")
- ✅ Shows user's actual name from AuthContext

### Test Profile:
```
Click: Profile (or username in navbar)
```

**Expected:**
- ✅ Shows `john@example.com` (NOT admin email)
- ✅ Shows john's username
- ✅ NO admin badge
- ✅ NO shield icon
- ✅ Label: "Membre actif"
- ✅ Bio: "Passionné d'IA..."

### Test Admin Block:
```
Type in browser: http://localhost:5173/admin
Press Enter
```

**Expected:**
- ✅ Immediately redirects to `/dashboard`
- ✅ Cannot access admin panel
- ✅ No error shown (silent redirect)

---

## Test 3: Logout & Re-login ✅

### Test Logout:
```
Click: Déconnexion button
```

**Expected:**
- ✅ Redirects to homepage
- ✅ Navbar shows "Connexion" and "S'inscrire"
- ✅ User data cleared

### Test Re-login as Different User:
```
1. Login as john@example.com
2. Check profile → Should see john's data
3. Logout
4. Login as admin@aidevclub.com
5. Check profile → Should see admin's data
```

**Expected:**
- ✅ Each login shows correct user's data
- ✅ No "John Doe" anywhere

---

## Test 4: Protected Routes ✅

### Test Without Login:
```
1. Make sure you're logged out
2. Try these URLs:
   - http://localhost:5173/dashboard
   - http://localhost:5173/profile
   - http://localhost:5173/admin
   - http://localhost:5173/polls
   - http://localhost:5173/forms
```

**Expected:**
- ✅ ALL redirect to `/login`
- ✅ No access without authentication

---

## Test 5: Mobile View ✅

### Admin Mobile Menu:
```
1. Login as admin
2. Resize browser to mobile (< 768px width)
3. Click hamburger menu (☰)
```

**Expected:**
- ✅ Shows "Admin Panel" with blue border
- ✅ Does NOT show "Dashboard"
- ✅ Shows Profile
- ✅ Shows Déconnexion

### User Mobile Menu:
```
1. Login as regular user
2. Resize browser to mobile
3. Click hamburger menu
```

**Expected:**
- ✅ Shows "Dashboard"
- ✅ Does NOT show "Admin Panel"
- ✅ Shows Profile
- ✅ Shows Déconnexion

---

## 🎯 Visual Verification

### Admin Profile Header:
```
┌─────────────────────────────────────┐
│ Admin User Name [🛡️ Admin]         │
│ admin@aidevclub.com                │
└─────────────────────────────────────┘
```

### User Profile Header:
```
┌─────────────────────────────────────┐
│ John Doe                           │
│ john@example.com                   │
└─────────────────────────────────────┘
```

### Admin Avatar:
```
     ┌─────────┐
     │   AU    │  ← Initials
     │    [🛡️] │  ← Admin badge
     └─────────┘
   Administrateur
```

### User Avatar:
```
     ┌─────────┐
     │   JD    │  ← Initials
     │         │  ← No badge
     └─────────┘
    Membre actif
```

---

## ✅ Success Checklist

Copy this and check off as you test:

```
[ ] Admin login redirects to /admin
[ ] User login redirects to /dashboard
[ ] Admin sees "Admin Panel" in navbar (blue)
[ ] User sees "Dashboard" in navbar
[ ] Admin profile shows admin@aidevclub.com
[ ] User profile shows john@example.com
[ ] Admin profile has shield badge
[ ] User profile has NO badge
[ ] Admin profile says "Administrateur"
[ ] User profile says "Membre actif"
[ ] Dashboard shows logged-in user's name (not "John Doe")
[ ] User CANNOT access /admin (redirected)
[ ] Admin does NOT see "Dashboard" link
[ ] Logout works correctly
[ ] Protected routes require login
[ ] Mobile menu shows correct links
```

---

## 🐛 Common Issues & Solutions

### Issue: Profile still shows "John Doe"
**Solution:**
```javascript
// Open browser console (F12)
localStorage.clear();
// Refresh page (F5)
// Login again
```

### Issue: Admin can still access /dashboard
**Check:**
- Is `ProtectedRoute` imported in App.tsx?
- Is LoginPage redirecting correctly?
- Clear cache and try again

### Issue: User can access /admin
**Check:**
- Is JWT token including `is_superuser`?
- Clear localStorage and login again
- Check backend auth.py includes role in token

### Issue: 422 Error on login
**Check:**
- Is backend running?
- Is database running?
- Check backend terminal for errors

---

## 📊 Test Results

```
Date: October 17, 2025
Tester: _______________

Admin Tests:
[ ] Login ✅
[ ] Profile Data ✅
[ ] Admin Badge ✅
[ ] Navigation ✅

User Tests:
[ ] Login ✅
[ ] Profile Data ✅
[ ] Dashboard ✅
[ ] Admin Block ✅

Protection Tests:
[ ] Route Guards ✅
[ ] Logout ✅
[ ] Mobile Menu ✅

Status: ☐ All Pass  ☐ Issues Found

Issues:
_________________________
_________________________
```

---

## 🎉 Expected Final Result

**Admin Experience:**
- Login → `/admin` panel
- See own email and username in profile
- Yellow admin badge visible
- "Administrateur" label
- "Admin Panel" link in navbar (blue)

**User Experience:**
- Login → `/dashboard`
- See own email and username in profile
- No admin badge
- "Membre actif" label
- "Dashboard" link in navbar
- Cannot access `/admin`

**Both:**
- No "John Doe" hardcoded data
- Each sees their own information
- Smooth, secure experience

---

**Status:** 🟢 Ready to Test  
**Date:** October 17, 2025
