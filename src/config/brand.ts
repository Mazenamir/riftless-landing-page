export const BRAND_CONFIG = {
  companyNameEn: 'Riftless',
  companyNameAr: 'ريفتلس',
  tagline: 'مش بنبيع أدوات، بنبيع وقتك اللي راجع.',
  mainHook: 'شركتك شغالة ليك… ولا إنت اللي شغال عندها؟',
  triggerWord: 'أوتوميشن',
  /**
   * عدّل رقم الواتساب هنا بالصيغة الدولية بدون + أو مسافات (مثال: 201012345678)
   */
  whatsappNumber: '201002372983',
  whatsappDisplay: '+201002372983',
  email: 'hello@riftless.ai',
  serviceRegion: 'مصر والخليج العربي',
} as const;

export function buildWhatsAppUrl(customMessage?: string): string {
  const message =
    customMessage?.trim() ||
    `أهلاً Riftless، ${BRAND_CONFIG.triggerWord} — عايز أعرف إزاي أأتمت الشغل المتكرر في شركتي.`;
  return `https://wa.me/${BRAND_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
