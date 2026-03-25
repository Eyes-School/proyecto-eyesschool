const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({ path: '.env.local' });

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

async function checkUsers() {
  console.log('--- Supabase Auth User List ---');
  const { data: { users }, error } = await supabase.auth.admin.listUsers();

  if (error) {
    console.error('Error listing users:', error.message);
    return;
  }

  users.forEach(user => {
    console.log(`Email: ${user.email}`);
    console.log(`Confirmed: ${user.email_confirmed_at ? 'Yes' : 'No'}`);
    console.log(`Last Sign In: ${user.last_sign_in_at || 'Never'}`);
    console.log(`Metadata:`, user.user_metadata);
    console.log('-----------------------------');
  });
}

checkUsers();
