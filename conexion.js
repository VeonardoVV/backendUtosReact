import { createClient } from "@supabase/supabase-js";

/* =========================
   SUPABASE CONEXIÓN
========================= */
export const supabase = createClient(
  "https://nwnyargnsnfsmoiewwqk.supabase.co",
  "sb_publishable_qHMWePeCnxoRvPef3lYA2g_xp_Rg9Yz"
);