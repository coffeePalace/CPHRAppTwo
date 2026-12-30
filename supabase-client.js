
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const SUPABASE_URL = 'https://moizoekpswcugjphxfho.supabase.co';

const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_dPI2sxIrPH7bUfImRx_W0w_GD7ucuQL';

const supabaseClient = createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY,
    {
        auth: {
            persistSession: true,
            autoRefreshToken: true,
            detectSessionInUrl: true
        }
    }
);

// Make the client accessible to the existing CPHRApp application
window.supabaseClient = supabaseClient;

console.log('CPHRApp: Supabase connection initialised');

