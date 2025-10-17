# 🎭 Role System Implementation

## Overview
The AI Dev Club now has a comprehensive role-based access control (RBAC) system with multiple organizational positions.

## Available Roles

### 1. **Super Admin** (`super_admin`)
- **Title**: Administrateur / President du Club
- **Permissions**: Full access to all admin features
- **Description**: The president and main administrator of the club

### 2. **Responsable Media** (`responsable_media`)
- **Title**: Responsable Media
- **Permissions**: Manage media content, communications
- **Description**: In charge of club's media and communication strategy

### 3. **Responsable Dev & AI** (`responsable_dev_ai`)
- **Title**: Responsable Dev & AI
- **Permissions**: Manage technical content, AI initiatives
- **Description**: Leads development and AI-related activities

### 4. **Responsable Events** (`responsable_events`)
- **Title**: Responsable des Événements
- **Permissions**: Create and manage events
- **Description**: Organizes club events and activities

### 5. **Responsable Community** (`responsable_community`)
- **Title**: Responsable Communauté
- **Permissions**: Manage community engagement
- **Description**: Handles community management and member relations

### 6. **Moderator** (`moderator`)
- **Title**: Modérateur
- **Permissions**: Moderate content, assist management
- **Description**: Helps maintain community standards

### 7. **Member** (`member`)
- **Title**: Membre
- **Permissions**: Standard member access
- **Description**: Regular club member

## Database Schema

### New Columns Added to `users` Table:
- `role` (ENUM): User's organizational role
- `bio` (VARCHAR(500)): User biography/description
- `position` (VARCHAR(100)): Custom position title

## Backend Changes

### Models (`backend/app/models/user.py`)
```python
class UserRole(str, enum.Enum):
    SUPER_ADMIN = "super_admin"
    RESPONSABLE_MEDIA = "responsable_media"
    RESPONSABLE_DEV_AI = "responsable_dev_ai"
    RESPONSABLE_EVENTS = "responsable_events"
    RESPONSABLE_COMMUNITY = "responsable_community"
    MODERATOR = "moderator"
    MEMBER = "member"
```

### Schemas (`backend/app/schemas/user.py`)
- Added `UserRole` enum
- Updated `UserBase` with `bio` and `position`
- Updated `UserCreate` with optional `role` parameter
- Updated `UserResponse` to include `role`

### Authentication (`backend/app/api/auth.py`)
- JWT token now includes `role` field
- Registration endpoint accepts role parameter
- Login returns user role information

## Frontend Changes

### AuthContext (`frontend/src/contexts/AuthContext.tsx`)
- Added `UserRole` type
- User interface includes `role`, `bio`, `position` fields
- Role information stored in localStorage

## Usage Examples

### Creating Users with Roles

#### Super Admin (President)
```bash
POST /api/auth/register
{
  "email": "president@aidevclub.com",
  "username": "president",
  "password": "securepassword",
  "full_name": "Ahmed Benali",
  "role": "super_admin",
  "position": "President du Club",
  "bio": "Fondateur et président de l'AI Dev Club"
}
```

#### Responsable Media
```bash
POST /api/auth/register
{
  "email": "media@aidevclub.com",
  "username": "media_manager",
  "password": "securepassword",
  "full_name": "Sara El Amrani",
  "role": "responsable_media",
  "position": "Responsable Communication",
  "bio": "Gestion des réseaux sociaux et communication du club"
}
```

#### Responsable Dev & AI
```bash
POST /api/auth/register
{
  "email": "tech@aidevclub.com",
  "username": "tech_lead",
  "password": "securepassword",
  "full_name": "Youssef Alaoui",
  "role": "responsable_dev_ai",
  "position": "Lead Technique",
  "bio": "Expert en IA et développement, anime les workshops techniques"
}
```

## Migration

The migration `004_add_user_roles` automatically:
1. Creates the `userrole` ENUM type in PostgreSQL
2. Adds `role`, `bio`, and `position` columns
3. Updates existing superusers to have `super_admin` role
4. Sets default role as `member` for all new users

## Role Display

### Role Labels in French:
- `super_admin` → "Administrateur / President"
- `responsable_media` → "Responsable Media"
- `responsable_dev_ai` → "Responsable Dev & AI"
- `responsable_events` → "Responsable Événements"
- `responsable_community` → "Responsable Communauté"
- `moderator` → "Modérateur"
- `member` → "Membre"

### Role Colors:
- Super Admin: Gold/Yellow (🟡)
- Responsables: Purple/Blue (🟣/🔵)
- Moderator: Green (🟢)
- Member: Gray (⚪)

## Security Notes

1. **Backward Compatibility**: `is_superuser` field maintained for compatibility
2. **Auto-Update**: Existing superusers automatically get `super_admin` role
3. **Default Role**: New registrations default to `member` role
4. **JWT Token**: Role included in JWT for frontend authorization

## Next Steps

### Recommended Enhancements:
1. Add role-based route protection in frontend
2. Implement permission checks for specific actions
3. Create role assignment UI for administrators
4. Add role badges to user profiles and lists
5. Create analytics dashboard showing role distribution

## Testing

### Test Accounts Created:
```
Super Admin:
- Email: admin@aidevclub.com
- Role: super_admin

Regular User:
- Email: john@example.com  
- Role: member
```

## Files Modified

### Backend:
- ✅ `backend/app/models/user.py` - Added UserRole enum and columns
- ✅ `backend/app/schemas/user.py` - Added role to schemas
- ✅ `backend/app/api/auth.py` - Updated JWT and registration
- ✅ `backend/alembic/versions/004_add_user_roles.py` - Migration file

### Frontend:
- ✅ `frontend/src/contexts/AuthContext.tsx` - Added role type and fields

## Verification

Run this SQL to check roles:
```sql
SELECT username, email, role, position, is_superuser 
FROM users;
```

## Author
System updated on: October 17, 2025
Migration version: 004_add_user_roles
