# Administrator Setup Guide

## Overview
This guide provides step-by-step instructions for setting up administrator accounts for Kumani Transport Services booking system.

## Prerequisites
1. Supabase account
2. Access to the project with admin privileges
3. Email address for the administrator

## Step 1: Create Administrator User

### Option A: Using Supabase Dashboard

1. Navigate to [Supabase Dashboard](https://app.supabase.com)
2. Open your project
3. Go to **Authentication** → **Users**
4. Click **Add user**
5. Enter:
   - **Email**: The administrator's email address
   - **Password**: Generate a secure password
   - Click **Create user**

### Option B: Using Supabase CLI (SQL)

```sql
-- Insert new user with temporary password
-- Password should be changed on first login
INSERT INTO auth.users (
  id,
  uuid,
  email,
  encrypted_password,
  email_confirm_at,
  confirmed_at,
  created_at
)
VALUES (
  gen_random_uuid(),
  gen_random_uuid(),
  'admin@example.com',
  crypt('temporary_password', gen_salt('bf')),
  NOW(),
  NOW(),
  NOW()
);
```

## Step 2: Assign Administrator Role

After creating the user:

1. Go to **Database** → **Table Editor**
2. Open the `administrators` table
3. Click **Insert row**
4. Fill in:
   - `user_id`: Select the user from Auth Users (use the UUID from step 1)
   - `role`: `admin` or `supervisor`
   - `name`: Administrator's full name
   - `email`: Administrator's email
   - `is_active`: true
5. Click **Save**

### SQL Example
```sql
INSERT INTO administrators (user_id, role, name, email, is_active)
VALUES (
  'USER_UUID_FROM_STEP_1',
  'admin',
  'John Doe',
  'admin@example.com',
  true
);
```

## Step 3: Configure Password Policy

### Password Requirements
- Minimum 12 characters
- Include uppercase letter
- Include lowercase letter
- Include one number
- Include one special character (!@#$%^&*)

### Example Password Reset Flow
```javascript
// Send password reset email
const { error } = await supabase.auth.resetPasswordForEmail(
  'admin@example.com',
  {
    redirectTo: 'https://kumani-transport-services.com/reset-password',
  }
);
```

## Step 4: Enable Two-Factor Authentication (2FA)

### For Administrators
1. In **Authentication** → **Settings**, ensure:
   - **Enable User Signups**: ON
   - **Enable 2FA**: ON
   - **Allow Users to Disable 2FA**: OFF (recommended for admins)

2. Administrator enables 2FA:
   - Log in to admin dashboard
   - Click **Security** in profile
   - Click **Enable 2FA**
   - Scan QR code with authenticator app
   - Enter verification code
   - Save backup codes

### SQL to Enable 2FA for Existing Admins
```sql
-- Update user to require 2FA
UPDATE auth.users
SET raw_app_meta_data = jsonb_set(raw_app_meta_data, '{amr}', '"[{\"method\": \"2fa\"}]"')
WHERE email = 'admin@example.com';
```

## Step 5: Verify Administrator Access

1. Log out of any existing session
2. Navigate to `/admin/login`
3. Enter administrator credentials
4. Verify admin dashboard loads correctly
5. Verify admin features function:
   - Viewing bookings
   - Updating booking status
   - Viewing enquiries
   - Accessing audit history

## Security Best Practices

### ⚠️ Critical Security Notes
1. **Never commit admin credentials** to version control
2. **Use environment variables** for any secret keys
3. **Enable auto-save for backup codes** (stored locally)
4. **Review active sessions** regularly
5. **Rotate passwords** every 90 days
6. **Keep 2FA enabled** at all times for admin accounts

### Role Hierarchy
| Role        | Permissions                          |
|-------------|--------------------------------------|
| `admin`     | Full access (all CRUD operations)    |
| `supervisor`| Read + status updates (limited)      |

## Password Recovery Procedure

### If Administrator Loses Password:
1. Admin clicks **Forgot Password** on login page
2. System sends password reset email via Resend
3. Admin clicks reset link (valid 1 hour)
4. Admin sets new password
5. System sends confirmation email
6. Admin must re-enable 2FA if 2FA was enabled

### SQL: Reset Administrator Password
```sql
-- Reset password using temporary password
UPDATE auth.users
SET encrypted_password = crypt('NEW_SECURE_PASSWORD', gen_salt('bf')),
    updated_at = NOW()
WHERE email = 'admin@example.com';
```

## Troubleshooting

### Common Issues

#### Unable to Log In
- Verify user exists in `auth.users`
- Verify `is_active = true` in `administrators` table
- Check user has confirmed email

#### 2FA Not Working
- Verify authenticator app is configured correctly
- Ensure time-based synchronization (TOTP)
- Use backup codes if authenticator fails

#### Role Not Recognized
- Confirm user exists in `administrators` table
- Confirm `role` column has valid value

## Emergency Access

### Emergency Administrator Setup
If primary admin is unavailable:

1. Contact the technical administrator
2. Use the following temporary SQL to create emergency access:
```sql
-- Emergency admin account (delete after use)
INSERT INTO administrators (user_id, role, name, email, is_active)
VALUES (
  'TEMP_USER_UUID',
  'admin',
  'Emergency Admin',
  'emergency@kumani.com',
  true
);
```

3. Immediately delete after regaining regular admin access

### Account Lockout Recovery
If account is locked due to failed login attempts:
```sql
-- Check for login attempts
SELECT * FROM auth.audit_log 
WHERE NOT event_type = 'LOGIN' 
AND ip_address = 'IP_ADDRESS' 
ORDER BY created_at DESC LIMIT 10;

-- Clear rate limiting (if applicable)
DELETE FROM auth.ratelimits WHERE user_id = 'USER_ID';
```

## Next Steps

After completing administrator setup:
1. [ ] Deploy migration to production database
2. [ ] Configure Supabase project settings
3. [ ] Set up email templates in Resend
4. [ ] Test password reset workflow
5. [ ] Verify 2FA functionality
6. [ ] Document admin credentials securely
7. [ ] Configure session timeout (recommended: 30 minutes)

---
**Important**: This documentation contains sensitive setup instructions. Do not share publicly.