---
name: Admin auth pattern
description: How ProtectedRoute enforces admin-only access on the NobleCut project.
---

## Rule
`ProtectedRoute` gates on two conditions: (1) active Supabase session, (2) `user.user_metadata.role === 'admin'`.

## Why
The original guard only checked for a session — any authenticated account could reach the admin panel. Admin users are seeded with `role: 'admin'` in user_metadata via the seeder script.

## How to apply
Any future admin route must go inside `<ProtectedRoute>`. To create an admin user, pass `{ data: { role: 'admin' } }` in the Supabase `createUser` options.
