// const { createClient } = require("@supabase/supabase-js");

// const supabaseUrl = process.env.SUPABASE_URL;
// const supabaseSecretKey = process.env.SUPABASE_SECRET_KEY;

// if (!supabaseUrl || !supabaseSecretKey) {
//   throw new Error("Supabase environment variables are missing");
// }

// const supabase = createClient(
//   supabaseUrl,
//   supabaseSecretKey
// );

// module.exports = supabase;

const { createClient } = require("@supabase/supabase-js");

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SECRET_KEY;

if (!supabaseUrl || !supabaseKey) {
  throw new Error("Supabase environment variables are missing");
}

const supabase = createClient(supabaseUrl, supabaseKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false,
    detectSessionInUrl: false,
  },
});

module.exports = supabase;
