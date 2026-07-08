/**
 * NobleCut — Demo Seeder
 *
 * Creates an admin user + demo bookings in Supabase.
 * Requires SUPABASE_SERVICE_ROLE_KEY env var.
 *
 * Usage:
 *   SUPABASE_SERVICE_ROLE_KEY=<your-secret-key> node scripts/seed.mjs
 */

import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = process.env.VITE_SUPABASE_URL || 'https://wwekewkwsihdywgocakq.supabase.co';
const SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!SERVICE_ROLE_KEY) {
  console.error('❌  SUPABASE_SERVICE_ROLE_KEY is required.');
  console.error('    Run: SUPABASE_SERVICE_ROLE_KEY=<key> node scripts/seed.mjs');
  process.exit(1);
}

const supabase = createClient(SUPABASE_URL, SERVICE_ROLE_KEY, {
  auth: { autoRefreshToken: false, persistSession: false },
});

// ── Admin credentials ─────────────────────────────────────────────────────
const ADMIN_EMAIL    = 'admin@noblecut.id';
const ADMIN_PASSWORD = 'NobleCut@Admin2024!';

// ── Demo bookings ─────────────────────────────────────────────────────────
const today = new Date().toISOString().slice(0, 10);
const tomorrow = new Date(Date.now() + 86400000).toISOString().slice(0, 10);
const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);

const DEMO_BOOKINGS = [
  { name: 'Budi Santoso',      phone: '+62 812-3456-7890', service: 'Signature Haircut',      barber: 'Ahmad Fauzi',   date: today,     time: '09:00', status: 'confirmed' },
  { name: 'Andi Wijaya',       phone: '+62 813-9876-5432', service: 'Beard Sculpting',        barber: 'Rizky Pratama', date: today,     time: '10:30', status: 'pending'   },
  { name: 'Reza Firmansyah',   phone: '+62 811-2222-3333', service: 'Hot Towel Shave',        barber: 'Daffa Ramadhan',date: tomorrow,  time: '13:00', status: 'pending'   },
  { name: 'Dani Kusuma',       phone: '+62 858-4444-5555', service: 'Full Grooming Package',  barber: 'Budi Setiawan', date: tomorrow,  time: '14:30', status: 'confirmed' },
  { name: 'Fajar Nugroho',     phone: '+62 877-6666-7777', service: 'Signature Haircut',      barber: 'Ahmad Fauzi',   date: tomorrow,  time: '11:15', status: 'pending'   },
  { name: 'Hendra Saputra',    phone: '+62 819-1111-2222', service: 'Beard Sculpting',        barber: 'Rizky Pratama', date: yesterday, time: '09:45', status: 'completed' },
  { name: 'Ivan Prasetyo',     phone: '+62 856-3333-4444', service: 'Signature Haircut',      barber: 'Daffa Ramadhan',date: yesterday, time: '13:45', status: 'completed' },
  { name: 'Joko Widodo',       phone: '+62 821-5555-6666', service: 'Full Grooming Package',  barber: 'Ahmad Fauzi',   date: yesterday, time: '15:15', status: 'cancelled' },
];

async function seedAdmin() {
  console.log('\n👤  Creating admin user...');
  const { data, error } = await supabase.auth.admin.createUser({
    email: ADMIN_EMAIL,
    password: ADMIN_PASSWORD,
    user_metadata: { role: 'admin', name: 'Admin NobleCut' },
    email_confirm: true,
  });

  if (error) {
    if (error.message.toLowerCase().includes('already been registered') ||
        error.message.toLowerCase().includes('already exists')) {
      console.log('   ℹ️  Admin user already exists — skipping creation.');
    } else {
      console.error('   ❌  Error:', error.message);
      process.exit(1);
    }
  } else {
    console.log(`   ✅  Created: ${data.user?.email}`);
  }
}

async function seedBookings() {
  console.log('\n📅  Seeding demo bookings...');
  const { error } = await supabase.from('bookings').insert(DEMO_BOOKINGS);
  if (error) {
    console.error('   ❌  Error seeding bookings:', error.message);
  } else {
    console.log(`   ✅  ${DEMO_BOOKINGS.length} bookings inserted.`);
  }
}

async function main() {
  console.log('🚀  NobleCut Demo Seeder');
  console.log('   Supabase:', SUPABASE_URL);

  await seedAdmin();
  await seedBookings();

  console.log('\n────────────────────────────────────────');
  console.log('📋  Demo Admin Credentials');
  console.log(`    Email   : ${ADMIN_EMAIL}`);
  console.log(`    Password: ${ADMIN_PASSWORD}`);
  console.log('    URL     : /admin/login');
  console.log('────────────────────────────────────────\n');
}

main();
