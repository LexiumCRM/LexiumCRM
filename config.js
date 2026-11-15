// ============================================================
// Lexium CRM sozlamalari. Faqat shu faylni oʻzgartiring.
// Supabase: Project Settings > API (yoki Data API / API Keys)
// DIQQAT: bu yerga FAQAT ochiq (anon / publishable) kalitni qoʻying.
// service_role / secret kalitni bu yerga HECH QACHON qoʻymang.
// ============================================================
window.LX = {
  SUPABASE_URL: 'https://sxyehpsmyzjznzhgcvvh.supabase.co',
  SUPABASE_ANON_KEY: 'sb_publishable_Um1sEQy_xHqgnUxAk7pf4A_A5tixcgP',
  // Oʻquvchi/xodim loginlari uchun ichki email domenlari (haqiqiy xat yuborilmaydi).
  // Edge Function dagi qiymat bilan bir xil boʻlishi shart.
  STUDENT_DOMAIN: 'students.lexiumcrm.test',
  STAFF_DOMAIN: 'staff.lexiumcrm.test',
  // Bepul Supabase tarifida bitta fayl chegarasi 50 MB. Pro tarifda oshirishingiz mumkin.
  MAX_FILE_MB: 50
};
