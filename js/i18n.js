/**
 * Complete Bilingual Dictionary (Arabic RTL default + English LTR)
 */
(function (window) {
  'use strict';

  var STORAGE_KEY = 'byshora_lang';

  var DICT = {
    ar: {
      announcement: 'عرض القطعتين: خصم 10% تلقائي عند طلب زجاجتين | توصيل لجميع محافظات مصر • الدفع عند الاستلام',
      navMen: 'عطور رجالي',
      navWomen: 'عطور حريمي',
      navUnisex: 'للجنسين',
      navOud: 'عود وشرقي',
      navDiscovery: 'مجموعات التجربة',
      navBest: 'الأكثر مبيعاً',
      navAll: 'كل المنتجات',
      navWoody: 'عطور خشبية وجلدية',
      navFresh: 'عطور منعشة وحمضية',
      navFloral: 'عطور زهرية ومسك',
      navSweet: 'عطور سويت وفانيليا',
      searchPlaceholder: 'ابحث عن عطر (عود، عنبر، فانيليا، رجالي...)',
      hero1Title: 'عطور مركّزة بثبات يدوم طوال اليوم',
      hero2Title: 'أرقى نفحات العود والعنبر الفرنسي',
      heroCta: 'تسوق الآن',
      featuredTitle: 'الأكثر مبيعاً',
      viewAll: 'عرض كل المنتجات',
      allProductsTitle: 'كل المنتجات',
      filterAvailability: 'التوفر:',
      filterAll: 'الكل',
      filterInStock: 'متوفر',
      filterOutStock: 'غير متوفر',
      filterPrice: 'السعر:',
      priceAll: 'كل الأسعار',
      priceUnder800: '400 ج.م',
      price800to1100: '450 ج.م',
      priceAbove1100: '500 ج.م فأكثر',
      sortBy: 'ترتيب حسب:',
      sortBest: 'الأكثر مبيعاً',
      sortPriceAsc: 'السعر: من الأقل للأعلى',
      sortPriceDesc: 'السعر: من الأعلى للأقل',
      sortNewest: 'الأحدث',
      productsCountSuffix: 'منتج',
      soldOut: 'نفذت الكمية',
      save10: 'وفر 10%',
      bundleBannerBadge: 'عرض الإعلانات الحصري',
      bundleBannerTitle: 'اطلب أي زجاجتين واحصل على خصم 10% تلقائياً',
      bundleBannerDesc: 'يصلك مع كل طلب عينة اختبار مجانية لتجربة العطر قبل فتح الزجاجة الأساسية — ضمان استبدال واسترجاع لمدة 14 يوم.',
      shopBundles: 'تصفح العطور',
      trust1Title: 'ثبات عالي +12 ساعة',
      trust1Desc: 'زيوت عطرية فرنسية مركّزة بثبات عالي.',
      trust2Title: 'توصيل سريع لكل مصر',
      trust2Desc: 'شحن خلال 1 إلى 5 أيام عمل لجميع المحافظات.',
      trust3Title: 'عينة تجربة مجانية',
      trust3Desc: 'جرّب العينة أولاً مع حرية الاسترجاع خلال 14 يوم.',
      trust4Title: 'الدفع عند الاستلام',
      trust4Desc: 'أو بالبطاقة البنكية وإنستاباي والمحافظ الإلكترونية.',
      chooseQty: 'اختر الكمية',
      oneBottle: '1 زجاجة',
      twoBottles: '2 زجاجة',
      regularPrice: 'السعر الأساسي',
      chooseSize: 'اختر الحجم',
      addToCart: 'أضف إلى السلة',
      buyNow: 'اطلب الآن — دفع عند الاستلام',
      shareProduct: 'مشاركة المنتج',
      copiedLink: 'تم نسخ رابط المنتج',
      youMayLike: 'قد يعجبك أيضاً',
      accNotes: 'الهرم العطري والمكونات',
      accLongevity: 'التركيز والثبات',
      accBottle: 'الحجم والتغليف',
      accShipping: 'الشحن والتوصيل',
      accReturns: 'الاستبدال والاسترجاع',
      accUsage: 'طريقة الاستخدام والتخزين',
      accWarranty: 'الضمان والأصالة',
      topNotes: 'مقدمة العطر',
      heartNotes: 'قلب العطر',
      baseNotes: 'قاعدة العطر',
      cartTitle: 'سلة التسوق',
      cartEmpty: 'سلة التسوق فارغة حالياً.',
      continueShopping: 'تصفح العطور',
      bundleApplied: 'تم تفعيل خصم القطعتين (10%)',
      addOneMoreForDiscount: 'أضف زجاجة أخرى لتحصل على خصم 10% تلقائياً!',
      subtotal: 'الإجمالي الفرعي',
      shippingCalcNote: 'يتم احتساب مصاريف الشحن عند إتمام الطلب.',
      viewCart: 'عرض السلة كاملة',
      checkoutBtn: 'إتمام الطلب الآن',
      colProduct: 'المنتج',
      colQty: 'الكمية',
      colTotal: 'الإجمالي',
      remove: 'حذف',
      checkoutTitle: 'إتمام الطلب السريع',
      contactTitle: 'بيانات التواصل',
      fullName: 'الاسم بالكامل *',
      phoneLabel: 'رقم الموبايل (عليه واتساب للتأكيد) *',
      emailLabel: 'البريد الإلكتروني (اختياري)',
      deliveryTitle: 'عنوان التوصيل (مصر)',
      governorateLabel: 'المحافظة *',
      addressLabel: 'العنوان بالتفصيل (الشارع، رقم العمارة، علامة مميزة) *',
      notesLabel: 'ملاحظات للمندوب (اختياري)',
      paymentTitle: 'طريقة الدفع',
      payCod: 'الدفع عند الاستلام (كاش)',
      payCodSub: 'ادفع عند استلام طلبك ومعاينة الشحنة',
      payOnline: 'دفع إلكتروني (فيزا / ميزة / محفظة / إنستاباي)',
      payOnlineSub: 'تأكيد فوري عبر بوابة الدفع الآمنة أو تحويل إنستاباي',
      discountCode: 'كود خصم (مثال: SHORA10 أو FB15)',
      applyCode: 'تطبيق',
      orderSummary: 'ملخص الطلب',
      shippingFee: 'مصاريف الشحن',
      bundleDiscountLabel: 'خصم عرض القطعتين (10%)',
      promoDiscountLabel: 'خصم الكوبون',
      totalAmount: 'الإجمالي النهائي',
      placeOrderBtn: 'تأكيد الطلب الآن',
      orderSuccessTitle: 'تم استلام طلبك بنجاح!',
      orderNumberLabel: 'رقم الطلب:',
      orderSuccessMsg: 'شكراً لتسوقك معنا! سيتواصل معك فريقنا لتأكيد الشحن خلال ساعات.',
      confirmViaWhatsapp: 'أرسل تفاصيل الطلب على واتساب لتسريع الشحن',
      footerAboutTitle: 'By Shora',
      footerAboutText: 'براند عطور مصري متخصص في العطور الفاخرة المركّزة بزيوت فرنسية أصلية وثبات يدوم طوال اليوم.',
      footerShopTitle: 'الأقسام',
      footerHelpTitle: 'خدمة العملاء',
      footerAdsTitle: 'إعدادات المتجر والإعلانات',
      footerMetaLink: 'ربط إعلانات فيسبوك وإنستجرام (Pixel & Catalog)',
      footerLangTitle: 'اللغة / Language'
    },
    en: {
      announcement: '2-Bottle Bundle: Automatic 10% Off | Delivery Across Egypt • Cash on Delivery Available',
      navMen: "Men's",
      navWomen: "Women's",
      navUnisex: 'Unisex',
      navOud: 'Oud & Oriental',
      navDiscovery: 'Discovery Sets',
      navBest: 'Best Sellers',
      navAll: 'All Products',
      navWoody: 'Woody & Leather',
      navFresh: 'Fresh & Citrus',
      navFloral: 'Floral & Musk',
      navSweet: 'Sweet & Vanilla',
      searchPlaceholder: 'Search perfumes (Oud, Amber, Vanilla, Men...)',
      hero1Title: 'Concentrated Perfumes Crafted to Last All Day',
      hero2Title: 'Fine Oud, Amber & French Essential Oils',
      heroCta: 'Buy now',
      featuredTitle: 'Best Sellers',
      viewAll: 'View all products',
      allProductsTitle: 'All products',
      filterAvailability: 'Availability:',
      filterAll: 'All',
      filterInStock: 'In stock',
      filterOutStock: 'Out of stock',
      filterPrice: 'Price:',
      priceAll: 'All prices',
      priceUnder800: 'LE 400',
      price800to1100: 'LE 450',
      priceAbove1100: 'LE 500+',
      sortBy: 'Sort by:',
      sortBest: 'Best selling',
      sortPriceAsc: 'Price, low to high',
      sortPriceDesc: 'Price, high to low',
      sortNewest: 'Date, new to old',
      productsCountSuffix: 'products',
      soldOut: 'Sold out',
      save10: 'Save 10%',
      bundleBannerBadge: 'AD EXCLUSIVE OFFER',
      bundleBannerTitle: 'Buy Any 2 Bottles & Save 10% Automatically',
      bundleBannerDesc: 'Every full bottle arrives with a complimentary 2ml tester vial so you can try the scent before unsealing the box — 14-day easy returns.',
      shopBundles: 'Shop perfumes',
      trust1Title: '12+ Hour Longevity',
      trust1Desc: 'High-concentration French fragrance oils.',
      trust2Title: 'Fast Egypt Delivery',
      trust2Desc: 'Delivered in 1–5 business days across all governorates.',
      trust3Title: 'Free Try-Before-Open Vial',
      trust3Desc: 'Test the free sample first with 14-day hassle-free returns.',
      trust4Title: 'Cash on Delivery',
      trust4Desc: 'Pay on delivery or via Visa, Mastercard, Meeza & InstaPay.',
      chooseQty: 'Choose a quantity',
      oneBottle: '1 bottle',
      twoBottles: '2 bottles',
      regularPrice: 'Regular price',
      chooseSize: 'Select size',
      addToCart: 'Add to cart',
      buyNow: 'Buy now — Cash on Delivery',
      shareProduct: 'Share',
      copiedLink: 'Product link copied!',
      youMayLike: 'You may also like',
      accNotes: 'Fragrance Notes',
      accLongevity: 'Concentration & Longevity',
      accBottle: 'Bottle & Packaging',
      accShipping: 'Shipping',
      accReturns: 'Returns & Exchange',
      accUsage: 'Care & Application',
      accWarranty: 'Authenticity Warranty',
      topNotes: 'Top Notes',
      heartNotes: 'Heart Notes',
      baseNotes: 'Base Notes',
      cartTitle: 'Your cart',
      cartEmpty: 'Your cart is currently empty.',
      continueShopping: 'Continue shopping',
      bundleApplied: '2-Bottle Bundle Discount (10%) Applied',
      addOneMoreForDiscount: 'Add 1 more bottle to unlock 10% off automatically!',
      subtotal: 'Subtotal',
      shippingCalcNote: 'Shipping calculated at checkout.',
      viewCart: 'View full cart',
      checkoutBtn: 'Check out',
      colProduct: 'Product',
      colQty: 'Quantity',
      colTotal: 'Total',
      remove: 'Remove',
      checkoutTitle: 'Express Checkout',
      contactTitle: 'Contact',
      fullName: 'Full Name *',
      phoneLabel: 'Mobile Number (WhatsApp preferred) *',
      emailLabel: 'Email (Optional)',
      deliveryTitle: 'Delivery (Egypt)',
      governorateLabel: 'Governorate *',
      addressLabel: 'Street Address, Building & Landmark *',
      notesLabel: 'Delivery Notes (Optional)',
      paymentTitle: 'Payment Method',
      payCod: 'Cash on Delivery (COD)',
      payCodSub: 'Pay in cash when your order arrives',
      payOnline: 'Pay via Card / Meeza / E-Wallet / InstaPay',
      payOnlineSub: 'Instant online payment or InstaPay transfer',
      discountCode: 'Discount code (e.g. SHORA10 or FB15)',
      applyCode: 'Apply',
      orderSummary: 'Order Summary',
      shippingFee: 'Shipping',
      bundleDiscountLabel: '2-Bottle Bundle (10% Off)',
      promoDiscountLabel: 'Promo Discount',
      totalAmount: 'Total',
      placeOrderBtn: 'Complete Order',
      orderSuccessTitle: 'Order Confirmed!',
      orderNumberLabel: 'Order ID:',
      orderSuccessMsg: 'Thank you for your order! Our team will reach out shortly to confirm delivery.',
      confirmViaWhatsapp: 'Send order summary on WhatsApp for priority dispatch',
      footerAboutTitle: 'By Shora',
      footerAboutText: 'Egyptian fragrance house crafting high-oil perfume blends with all-day sillage.',
      footerShopTitle: 'Collections',
      footerHelpTitle: 'Customer Care',
      footerAdsTitle: 'Store & Social Ads',
      footerMetaLink: 'Facebook & Instagram Ads Setup (Pixel & Catalog)',
      footerLangTitle: 'Language / اللغة'
    }
  };

  function getLang() {
    try {
      var urlLang = new URLSearchParams(window.location.search).get('lang');
      if (urlLang === 'ar' || urlLang === 'en') {
        localStorage.setItem(STORAGE_KEY, urlLang);
        return urlLang;
      }
      var stored = localStorage.getItem(STORAGE_KEY);
      return stored === 'en' ? 'en' : 'ar';
    } catch (e) {
      return 'ar';
    }
  }

  function setLang(lang) {
    var safe = lang === 'en' ? 'en' : 'ar';
    try {
      localStorage.setItem(STORAGE_KEY, safe);
    } catch (e) {}
    applyDirection(safe);
    return safe;
  }

  function applyDirection(lang) {
    var html = document.documentElement;
    html.lang = lang;
    html.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }

  function t(key) {
    var lang = getLang();
    return (DICT[lang] && DICT[lang][key]) || DICT.en[key] || key;
  }

  function formatEGP(amount) {
    var num = Number(amount || 0).toFixed(2);
    return 'LE ' + num.replace(/\B(?=(\d{3})+(?!\d))/g, ',') + ' EGP';
  }

  applyDirection(getLang());

  window.BYSHORA_I18N = {
    getLang: getLang,
    setLang: setLang,
    t: t,
    formatEGP: formatEGP,
    applyDirection: applyDirection
  };
})(window);
