/**
 * Store & Meta Ads Configuration
 * Update these values (or configure live via meta-ads.html) before publishing.
 */
(function (window) {
  'use strict';

  var savedMeta = {};
  try {
    savedMeta = JSON.parse(localStorage.getItem('byshora_meta_config') || '{}');
  } catch (e) {}

  window.BYSHORA_CONFIG = {
    brandNameEn: 'By Shora',
    brandNameAr: 'By Shora',
    monogram: 'BS',
    logoImage: 'assets/images/logo-by-shora-transparent.png',
    currency: 'EGP',
    whatsappNumber: savedMeta.whatsappNumber || '201201344094',
    supportEmail: 'hello@byshora.example',
    siteBaseUrl: savedMeta.siteBaseUrl || window.location.origin,

    // Facebook & Instagram Ads (Meta Pixel + CAPI)
    metaPixelId: savedMeta.metaPixelId || '', // e.g. '1234567890123456'
    metaDomainVerification: savedMeta.metaDomainVerification || '',
    metaCapiEndpoint: savedMeta.metaCapiEndpoint || '/api/meta-capi',
    enableCapiRelay: Boolean(savedMeta.enableCapiRelay),

    // Automatic Bundle Offer (matching Arij Bags: Save 10% on 2+ items)
    bundleMinQty: 2,
    bundleDiscountPercent: 10,

    // Promo Codes for Facebook & Instagram Ad Campaigns
    promoCodes: {
      SHORA10: { type: 'percent', value: 10, labelAr: 'خصم 10% إضافي', labelEn: '10% Extra Off' },
      FB15: { type: 'percent', value: 15, labelAr: 'عرض فيسبوك 15%', labelEn: 'Facebook Ad 15% Off' },
      IG15: { type: 'percent', value: 15, labelAr: 'عرض إنستجرام 15%', labelEn: 'Instagram Ad 15% Off' },
      FREESHIP: { type: 'freeship', value: 0, labelAr: 'شحن مجاني', labelEn: 'Free Shipping' }
    },

    // Egypt Governorates Shipping Table (matching Arij Bags 50-95 EGP tiers)
    governorates: [
      { id: 'cairo', nameAr: 'القاهرة', nameEn: 'Cairo', fee: 55, etaAr: '1 - 2 يوم عمل', etaEn: '1-2 business days' },
      { id: 'giza', nameAr: 'الجيزة', nameEn: 'Giza', fee: 55, etaAr: '1 - 2 يوم عمل', etaEn: '1-2 business days' },
      { id: 'alex', nameAr: 'الإسكندرية', nameEn: 'Alexandria', fee: 65, etaAr: '2 - 3 أيام عمل', etaEn: '2-3 business days' },
      { id: 'delta', nameAr: 'محافظات الدلتا (المنوفية / الغربية / الدقهلية / الشرقية / البحيرة / القليوبية)', nameEn: 'Delta Governorates', fee: 70, etaAr: '2 - 4 أيام عمل', etaEn: '2-4 business days' },
      { id: 'canal', nameAr: 'مدن القناة (بورسعيد / الإسماعيلية / السويس)', nameEn: 'Canal Cities', fee: 75, etaAr: '2 - 4 أيام عمل', etaEn: '2-4 business days' },
      { id: 'upper', nameAr: 'الصعيد (الفيوم / بني سويف / المنيا / أسيوط / سوهاج / قنا / الأقصر / أسوان)', nameEn: 'Upper Egypt', fee: 85, etaAr: '3 - 5 أيام عمل', etaEn: '3-5 business days' },
      { id: 'redsea', nameAr: 'البحر الأحمر وشرم الشيخ ومطروح', nameEn: 'Red Sea / Sinai / Matrouh', fee: 95, etaAr: '4 - 7 أيام عمل', etaEn: '4-7 business days' }
    ]
  };
})(window);
