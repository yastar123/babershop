---
name: Supabase stats counting
description: How to get accurate row counts from Supabase without fetching all data.
---

## Rule
Use `select('*', { count: 'exact', head: true })` with filters. Never derive aggregate counts from a `.limit(N)` data fetch.

## Why
A `LIMIT 50` fetch capped derived counts at 50 — any table with more rows produced wrong dashboard numbers.

## How to apply
Run one `select({count:'exact',head:true})` per filtered metric, in parallel via `Promise.all`. Check the returned `error` per query and surface partial failures independently.
