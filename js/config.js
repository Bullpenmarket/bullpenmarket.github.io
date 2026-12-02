/* Bullpen Market — public site config.
   The Supabase anon key is a public key by design; row-level security protects the data. */
window.BPM_CONFIG = {
  supabaseUrl: 'https://nfnddrzcidfiejwyfyvv.supabase.co',
  supabaseAnonKey: 'sb_publishable_TqyHsHCtR0um6XyAGl_gWQ_r9bClrL4',
  // Stripe Payment Links for Bullpen Pro (filled in after Stripe is connected)
  proMonthlyLink: '',
  proYearlyLink: '',
  proMonthlyPrice: '$5.99',
  proYearlyPrice: '$49',
  freeWatchLimit: 15,
  // Google Analytics 4 Measurement ID (looks like G-XXXXXXXXXX). Analytics loads only after a visitor accepts cookies.
  gaId: 'G-PG0Z4M7X8H',
};
