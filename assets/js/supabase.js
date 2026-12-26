// HAWASSA TECHSPACE - SUPABASE CONNECTION

const SUPABASE_URL =
  "https://xgpqbxgpitlzyudmvoqx.supabase.co";

const SUPABASE_PUBLISHABLE_KEY =
  "sb_publishable_2mfKYXmjpEZMzuvQa0SSyg_3OaeRdCZ";

const supabaseClient = supabase.createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY
);

window.supabaseClient = supabaseClient;
