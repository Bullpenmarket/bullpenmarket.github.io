/* Bullpen Market — public site config.
   The Supabase anon key is a public key by design; row-level security protects the data. */
window.BPM_CONFIG = {
  supabaseUrl: '',
  supabaseAnonKey: '',
  // Stripe Payment Links for Bullpen Pro (filled in after Stripe is connected)
  proMonthlyLink: '',
  proYearlyLink: '',
  proMonthlyPrice: '$5.99',
  proYearlyPrice: '$49',
  freeWatchLimit: 25,
};
