import { Injectable, PLATFORM_ID, Inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { BehaviorSubject } from 'rxjs';

export type Language = 'fr' | 'en' | 'ar';

@Injectable({
  providedIn: 'root'
})
export class LanguageService {
  private defaultLang: Language = 'fr';
  private currentLangSubject = new BehaviorSubject<Language>(this.defaultLang);
  currentLang$ = this.currentLangSubject.asObservable();
  private observer: MutationObserver | null = null;

  // Native Translation Dictionary for Header & Footer
  private translations: Record<Language, Record<string, string>> = {
    fr: {
      'footer.delivery_title': 'Livraison Rapide',
      'footer.delivery_desc': 'En 24-48h partout',
      'footer.payment_title': 'Paiement Sécurisé',
      'footer.payment_desc': '100% protégé',
      'footer.support_title': 'Support 24/7',
      'footer.support_desc': 'À votre service',
      
      'footer.about': 'À propos',
      'footer.about_us': 'Qui sommes-nous',
      'footer.values': 'Nos valeurs',
      'footer.careers': 'Carrières',
      'footer.blog': 'Blog',
      
      'footer.client_service': 'Service Client',
      'footer.help_center': 'Centre d\'aide',
      'footer.contact': 'Contact',
      'footer.returns': 'Retours & échanges',
      'footer.shipping': 'Livraison',
      
      'footer.sellers': 'Vendeurs',
      'footer.become_seller': 'Devenir vendeur',
      'footer.selling_tools': 'Outils de vente',
      'footer.marketing': 'Pub & marketing',
      'footer.resources': 'Ressources',
      
      'footer.legal': 'Légal',
      'footer.terms': 'Conditions d\'utilisation',
      'footer.privacy': 'Politique de confidentialité',
      'footer.cookies': 'Cookies',
      'footer.notices': 'Mentions légales',
      
      'footer.connect': 'Connectez-vous',
      'footer.follow_us': 'Suivez-nous sur les réseaux',
      'footer.rights': '© 2026 AGRIMA. Tous droits réservés.',
      'footer.accepts': 'Accepte',
      'footer.cameroon': 'cm Cameroun',

      'header.whatsapp_support': 'Support: +237 655147477',
      'header.free_shipping': 'Livraison gratuite à partir de 500 FCFA',
      'header.search_placeholder': 'Recherche produits, vendeurs...',
      'header.search_btn': 'Rechercher',
      'header.search_by_image': 'Rechercher par image',
      'header.camera': 'Caméra',
      'header.import_photo': 'Importer une photo',
      'header.capture': 'Capturer',
      'header.cancel': 'Annuler',
      'header.favorites': 'Favoris',
      'header.tracking': 'Suivi',
      'header.cart': 'Panier',
      'header.login': 'Connexion',
      'header.logout': 'Déconnexion',
      'header.premium': 'Premium',
      'header.all_products': 'Tous les produits',
      'header.fruits_veg': 'Fruits & Légumes',
      'header.dairy': 'Produits Laitiers',
      'header.dry_products': 'Produits Secs',
      'header.bio': 'Bio & Écologique',
      'header.app': 'Application',
      'header.sell_with_us': 'Vendez avec nous',
      'header.app_title': 'L\'expérience AGRIMA dans votre poche',
      'header.app_desc': 'Suivez vos commandes, recevez des notifications et profitez d\'offres exclusives.',
      'header.scan_to_download': 'Scannez pour télécharger',
      'header.seller_title': 'Devenez Vendeur d\'Elite',
      'header.seller_desc': 'Vendez vos produits partout au Cameroun.',
      'header.open_shop': 'Ouvrir ma boutique',
      'header.growth': 'Croissance',
      'header.new_clients': 'Nouveaux clients',
      'header.logistics': 'Logistique',
      'header.full_management': 'Gestion complète',
      'header.expert_help': 'Aide experte'
    },
    en: {
      'footer.delivery_title': 'Fast Delivery',
      'footer.delivery_desc': 'In 24-48h everywhere',
      'footer.payment_title': 'Secure Payment',
      'footer.payment_desc': '100% protected',
      'footer.support_title': '24/7 Support',
      'footer.support_desc': 'At your service',
      
      'footer.about': 'About Us',
      'footer.about_us': 'Who are we',
      'footer.values': 'Our values',
      'footer.careers': 'Careers',
      'footer.blog': 'Blog',
      
      'footer.client_service': 'Customer Service',
      'footer.help_center': 'Help Center',
      'footer.contact': 'Contact',
      'footer.returns': 'Returns & Exchanges',
      'footer.shipping': 'Shipping',
      
      'footer.sellers': 'Sellers',
      'footer.become_seller': 'Become a seller',
      'footer.selling_tools': 'Selling tools',
      'footer.marketing': 'Ads & Marketing',
      'footer.resources': 'Resources',
      
      'footer.legal': 'Legal',
      'footer.terms': 'Terms of Use',
      'footer.privacy': 'Privacy Policy',
      'footer.cookies': 'Cookies',
      'footer.notices': 'Legal Notices',
      
      'footer.connect': 'Connect',
      'footer.follow_us': 'Follow us on social media',
      'footer.rights': '© 2026 AGRIMA. All rights reserved.',
      'footer.accepts': 'Accepts',
      'footer.cameroon': 'cm Cameroon',

      'header.whatsapp_support': 'Support: +237 655147477',
      'header.free_shipping': 'Free shipping from 500 FCFA',
      'header.search_placeholder': 'Search products, sellers...',
      'header.search_btn': 'Search',
      'header.search_by_image': 'Search by image',
      'header.camera': 'Camera',
      'header.import_photo': 'Import a photo',
      'header.capture': 'Capture',
      'header.cancel': 'Cancel',
      'header.favorites': 'Favorites',
      'header.tracking': 'Track Order',
      'header.cart': 'Cart',
      'header.login': 'Login',
      'header.logout': 'Logout',
      'header.premium': 'Premium',
      'header.all_products': 'All products',
      'header.fruits_veg': 'Fruits & Vegetables',
      'header.dairy': 'Dairy Products',
      'header.dry_products': 'Dry Products',
      'header.bio': 'Organic & Eco-friendly',
      'header.app': 'Application',
      'header.sell_with_us': 'Sell with us',
      'header.app_title': 'AGRIMA experience in your pocket',
      'header.app_desc': 'Track your orders, receive notifications, and enjoy exclusive offers.',
      'header.scan_to_download': 'Scan to download',
      'header.seller_title': 'Become an Elite Seller',
      'header.seller_desc': 'Sell your products anywhere in Cameroon.',
      'header.open_shop': 'Open my shop',
      'header.growth': 'Growth',
      'header.new_clients': 'New customers',
      'header.logistics': 'Logistics',
      'header.full_management': 'Full management',
      'header.expert_help': 'Expert support'
    },
    ar: {
      'footer.delivery_title': 'توصيل سريع',
      'footer.delivery_desc': 'خلال 24-48 ساعة في كل مكان',
      'footer.payment_title': 'دفع آمن',
      'footer.payment_desc': 'محمي بنسبة 100%',
      'footer.support_title': 'دعم 24/7',
      'footer.support_desc': 'في خدمتكم',
      
      'footer.about': 'معلومات عنا',
      'footer.about_us': 'من نحن',
      'footer.values': 'قيمنا',
      'footer.careers': 'وظائف',
      'footer.blog': 'المدونة',
      
      'footer.client_service': 'خدمة العملاء',
      'footer.help_center': 'مركز المساعدة',
      'footer.contact': 'اتصل بنا',
      'footer.returns': 'المرتجعات والاستبدال',
      'footer.shipping': 'الشحن والتوصيل',
      
      'footer.sellers': 'البائعون',
      'footer.become_seller': 'كن بائعاً',
      'footer.selling_tools': 'أدوات البيع',
      'footer.marketing': 'الإعلانات والتسويق',
      'footer.resources': 'الموارد',
      
      'footer.legal': 'قانوني',
      'footer.terms': 'شروط الاستخدام',
      'footer.privacy': 'سياسة الخصوصية',
      'footer.cookies': 'ملفات تعريف الارتباط',
      'footer.notices': 'إشعارات قانونية',
      
      'footer.connect': 'اتصل بنا',
      'footer.follow_us': 'تابعنا على شبكات التواصل',
      'footer.rights': '© 2026 أجرِيما. جميع الحقوق محفوظة.',
      'footer.accepts': 'يقبل',
      'footer.cameroon': 'cm الكاميرون',

      'header.whatsapp_support': 'الدعم: +237 655147477',
      'header.free_shipping': 'شحن مجاني ابتداءً من 500 فرنك سيفا',
      'header.search_placeholder': 'البحث عن منتجات، بائعين...',
      'header.search_btn': 'بحث',
      'header.search_by_image': 'بحث بالصورة',
      'header.camera': 'الكاميرا',
      'header.import_photo': 'استيراد صورة',
      'header.capture': 'التقاط',
      'header.cancel': 'إلغاء',
      'header.favorites': 'المفضلة',
      'header.tracking': 'تتبع الطلب',
      'header.cart': 'السلة',
      'header.login': 'تسجيل الدخول',
      'header.logout': 'تسجيل الخروج',
      'header.premium': 'مميز',
      'header.all_products': 'جميع المنتجات',
      'header.fruits_veg': 'خضار وفواكه',
      'header.dairy': 'منتجات الألبان',
      'header.dry_products': 'منتجات جافة',
      'header.bio': 'عضوي وصديق للبيئة',
      'header.app': 'التطبيق',
      'header.sell_with_us': 'بع معنا',
      'header.app_title': 'تجربة أجرِيما في جيبك',
      'header.app_desc': 'تتبع طلباتك، واستلم الإشعارات واستمتع بعروض حصرية.',
      'header.scan_to_download': 'امسح الرمز للتحميل',
      'header.seller_title': 'كن بائعاً متميزاً',
      'header.seller_desc': 'بع منتجاتك في أي مكان في الكاميرون.',
      'header.open_shop': 'افتح metjari',
      'header.growth': 'النمو',
      'header.new_clients': 'عملاء جدد',
      'header.logistics': 'الخدمات اللوجستية',
      'header.full_management': 'إدارة كاملة',
      'header.expert_help': 'دعم الخبراء'
    }
  };

  // Comprehensive page content translation dictionary
  private pageTranslations: Record<Language, Record<string, string>> = {
    fr: {},
    en: {
      'Bienvenue sur': 'Welcome to',
      'Tomates Bio': 'Organic Tomatoes',
      'Tomates Bio Premium': 'Premium Organic Tomatoes',
      'Bananes Plantain': 'Plantain Bananas',
      'Bananes Douces': 'Sweet Bananas',
      'Mangues Fraîches': 'Fresh Mangoes',
      'Avocats Hass': 'Hass Avocados',
      'Papayes': 'Papayas',
      'Carottes du Nord': 'Northern Carrots',
      'Carottes Biologiques': 'Organic Carrots',
      'Carottes Bio': 'Organic Carrots',
      'Oignons Rouges': 'Red Onions',
      'Oignons Frais': 'Fresh Onions',
      'Salades Vertes': 'Green Salads',
      'Salade Laitue Bio': 'Organic Lettuce',
      'Ail Blanc d\'Afrique': 'White African Garlic',
      'Gingembre Frais': 'Fresh Ginger',
      'Poires Douces Beurre Hardy': 'Sweet Hardy Butter Pears',
      'Oranges Navel Juteuses': 'Juicy Navel Oranges',
      'Pommes de terre Bio': 'Organic Potatoes',
      'Poireaux Bio Extra': 'Extra Organic Leeks',
      'Pommes Gala': 'Gala Apples',
      'Piments Rouges Forts': 'Hot Red Peppers',
      
      'Du champ à votre assiette': 'From the farm to your plate',
      'Bienvenue sur AGRIMA': 'Welcome to AGRIMA',
      'Commandez vos produits agricoles locaux en un clic. Nous connectons les meilleurs producteurs du Cameroun à votre table.': 'Order local agriculture products in one click. We connect the best producers to your table.',
      'Découvrir le marché': 'Discover the market',
      'Comment ça marche ?': 'How does it work?',
      'Catégories': 'Categories',
      'Voir tout': 'View all',
      'Voir tous': 'View all',
      'Produits en Réduction': 'Discounted Products',
      'Produits Populaires': 'Popular Products',
      'Détails': 'Details',
      'BIO': 'ORGANIC',
      
      'Se déconnecter': 'Log out',
      'Mes Informations': 'My Information',
      'Mes Commandes': 'My Orders',
      'Mes Adresses': 'My Addresses',
      'Paiements': 'Payments',
      'Favoris': 'Favorites',
      'Administration': 'Administration',
      'Espace Producteur': 'Producer Area',
      'Modération': 'Moderation',
      'Informations Personnelles': 'Personal Information',
      'Nom complet': 'Full Name',
      'Email': 'Email',
      'Téléphone': 'Phone',
      'Adresse de résidence': 'Residential Address',
      'Enregistrer les modifications': 'Save Changes',
      'Historique des commandes': 'Order History',
      'Aucune commande pour le moment': 'No orders at the moment',
      'Découvrir nos produits': 'Discover our products',
      'Ajouter une adresse': 'Add Address',
      'Adresse Principale': 'Main Address',
      'Veuillez définir une adresse': 'Please set an address',
      'Adresse secondaire': 'Secondary address',
      'Par défaut': 'Default',
      'Modifier': 'Edit',
      'Supprimer': 'Delete',
      'Moyens de Paiement': 'Payment Methods',
      'Nouveau compte': 'New Account',
      'Ajouter un compte Mobile Money': 'Add Mobile Money Account',
      'Orange Money': 'Orange Money',
      'Mobile Money': 'Mobile Money',
      'Numéro de téléphone (ex: 699...)': 'Phone number (e.g. 699...)',
      'Nom complet du propriétaire': 'Owner\'s Full Name',
      'Confirmer l\'ajout': 'Confirm Addition',
      'Annuler': 'Cancel',
      'Aucun moyen de paiement enregistré': 'No registered payment methods',
      'Mes Produits Favoris': 'My Favorites',
      'Votre liste est vide': 'Your list is empty',
      'Ajoutez les produits qui vous plaisent pour les retrouver facilement plus tard.': 'Add products you like to find them easily later.',
      'Parcourir le catalogue': 'Browse Catalogue',
      'Ajouté le': 'Added on',
      
      'Suivi de Commande': 'Order Tracking',
      'Suivre une commande': 'Track Order',
      'Entrez le numéro de commande': 'Enter the order number',
      'Rechercher': 'Search',
      'Commande #': 'Order #',
      'Statut de la commande': 'Order Status',
      'Suivi en temps réel': 'Real-time Tracking',
      'Destination': 'Destination',
      'Centrer': 'Center',
      'Recadrer': 'Recenter',
      'Distance restante': 'Remaining Distance',
      'Temps estimé': 'Estimated Time',
      'Vitesse moyenne': 'Average Speed',
      'Livraison': 'Delivery',
      'Paiement': 'Payment',
      'Montant:': 'Amount:',
      'Frais:': 'Fees:',
      'Produits commandés': 'Ordered Products',
      'Quantité:': 'Quantity:',
      'Contacter le support': 'Contact Support',
      'Relancer la livraison': 'Request Delivery Update',
      'Dernières commandes': 'Recent Orders',
      'Aucune commande trouvée': 'No orders found',
      'Paiement Validé avec Succès !': 'Payment Successfully Validated!',
      'Votre paiement par portefeuille électronique a bien été débité. La commande a été créée avec succès et est en attente de préparation !': 'Your payment via electronic wallet was debited. The order was successfully created and is awaiting preparation!'
    },
    ar: {
      'Bienvenue sur': 'مرحباً بكم في',
      'Tomates Bio': 'طماطم عضوية',
      'Tomates Bio Premium': 'طماطم عضوية ممتازة',
      'Bananes Plantain': 'موز بلانتين',
      'Bananes Douces': 'موز حلو',
      'Mangues Fraîches': 'مانجو طازجة',
      'Avocats Hass': 'أفوكادو هاس',
      'Papayes': 'بابايا',
      'Carottes du Nord': 'جزر شمالي',
      'Carottes Biologiques': 'جزر عضوي',
      'Carottes Bio': 'جزر عضوي',
      'Oignons Rouges': 'بصل أحمر',
      'Oignons Frais': 'بصل طازج',
      'Salades Vertes': 'سلطة خضراء',
      'Salade Laitue Bio': 'خس عضوي',
      'Ail Blanc d\'Afrique': 'ثوم أفريقي أبيض',
      'Gingembre Frais': 'زنجبيل طازج',
      'Poires Douces Beurre Hardy': 'كمثرى زبدة هاردي حلوة',
      'Oranges Navel Juteuses': 'برتقال أبو سرة عصيري',
      'Pommes de terre Bio': 'بطاطس عضوية',
      'Poireaux Bio Extra': 'كراث عضوي ممتاز',
      'Pommes Gala': 'تفاح جالا',
      'Piments Rouges Forts': 'فلفل أحمر حار',
      
      'Du champ à votre assiette': 'من المزرعة إلى مائدتك',
      'Bienvenue sur AGRIMA': 'مرحباً بكم في أجرِيما',
      'Commandez vos produits agricoles locaux en un clic. Nous connectons les meilleurs producteurs du Cameroun à votre table.': 'اطلب منتجاتك الزراعية المحلية بنقرة واحدة. نحن نربط أفضل المنتجين في الكاميرون بمائدتك.',
      'Découvrir le marché': 'اكتشف السوق',
      'Comment ça marche ?': 'كيف يعمل؟',
      'Catégories': 'الفئات',
      'Voir tout': 'عرض الكل',
      'Voir tous': 'عرض الكل',
      'Produits en Réduction': 'منتجات مخفضة',
      'Produits Populaires': 'منتجات شائعة',
      'Détails': 'التفاصيل',
      'BIO': 'عضوي',
      
      'Se déconnecter': 'تسجيل الخروج',
      'Mes Informations': 'معلوماتي',
      'Mes Commandes': 'طلباتي',
      'Mes Adresses': 'عناويني',
      'Paiements': 'المدفوعات',
      'Favoris': 'المفضلة',
      'Administration': 'الإدارة',
      'Espace Producteur': 'مساحة المنتج',
      'Modération': 'الإشراف',
      'Informations Personnelles': 'معلومات شخصية',
      'Nom complet': 'الاسم الكامل',
      'Email': 'البريد الإلكتروني',
      'Téléphone': 'الهاتف',
      'Adresse de résidence': 'عنوان السكن',
      'Enregistrer les modifications': 'حفظ التغييرات',
      'Historique des commandes': 'سجل الطلبات',
      'Aucune commande pour le moment': 'لا توجد طلبات حالياً',
      'Découvrir nos produits': 'اكتشف منتجاتنا',
      'Ajouter une adresse': 'إضافة عنوان',
      'Adresse Principale': 'العنوان الرئيسي',
      'Veuillez définir une adresse': 'يرجى تحديد عنوان',
      'Adresse secondaire': 'عنوان ثانوي',
      'Par défaut': 'افتراضي',
      'Modifier': 'تعديل',
      'Supprimer': 'حذف',
      'Moyens de Paiement': 'وسائل الدفع',
      'Nouveau compte': 'حساب جديد',
      'Ajouter un compte Mobile Money': 'إضافة حساب موبايل موني',
      'Orange Money': 'أورنج موني',
      'Mobile Money': 'موبايل موني',
      'Numéro de téléphone (ex: 699...)': 'رقم الهاتف (مثال: 699...)',
      'Nom complet du propriétaire': 'اسم المالك الكامل',
      'Confirmer l\'ajout': 'تأكيد الإضافة',
      'Annuler': 'إلغاء',
      'Aucun moyen de paiement enregistré': 'لا توجد وسيلة دفع مسجلة',
      'Mes Produits Favoris': 'منتجاتي المفضلة',
      'Votre liste est vide': 'قائمتك فارغة',
      'Ajoutez les produits qui vous plaisent pour les retrouver facilement plus tard.': 'أضف المنتجات التي تعجبك لتجدها بسهولة لاحقاً.',
      'Parcourir le catalogue': 'تصفح الكتالوج',
      'Ajouté le': 'أضيف في',
      
      'Suivi de Commande': 'تتبع الطلب',
      'Suivre une commande': 'تتبع الطلب',
      'Entrez le numéro de commande': 'أدخل رقم الطلب',
      'Rechercher': 'بحث',
      'Commande #': 'طلب رقم',
      'Statut de la commande': 'حالة الطلب',
      'Suivi en temps réel': 'التتبع في الوقت الحقيقي',
      'Destination': 'الوجهة',
      'Centrer': 'توسيط',
      'Recadrer': 'ملاءمة الحدود',
      'Distance restante': 'المسافة المتبقية',
      'Temps estimé': 'الوقت المقدر',
      'Vitesse moyenne': 'متوسط السرعة',
      'Livraison': 'التوصيل',
      'Paiement': 'الدفع',
      'Montant:': 'المبلغ:',
      'Frais:': 'الرسوم:',
      'Produits commandés': 'المنتجات المطلوبة',
      'Quantité:': 'الكمية:',
      'Contacter le support': 'الاتصال بالدعم',
      'Relancer la livraison': 'إعادة إرسال التوصيل',
      'Dernières commandes': 'الطلبات الأخيرة',
      'Aucune commande trouvée': 'لم يتم العثور على طلبات',
      'Paiement Validé avec Succès !': 'تم التحقق من الدفع بنجاح!',
      'Votre paiement par portefeuille électronique a bien été débité. La commande a été créée avec succès et est en attente de préparation !': 'تم خصم دفعتك بنجاح من المحفظة الإلكترونية. تم إنشاء الطلب بنجاح وهو قيد التحضير!'
    }
  };

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
    if (isPlatformBrowser(this.platformId)) {
      const savedLang = localStorage.getItem('agrima_lang') as Language;
      const initialLang = (savedLang && ['fr', 'en', 'ar'].includes(savedLang)) ? savedLang : this.defaultLang;
      
      // Initialize with small delay to let templates render
      setTimeout(() => {
        this.setLanguage(initialLang);
      }, 100);
    }
  }

  getCurrentLanguage(): Language {
    return this.currentLangSubject.value;
  }

  setLanguage(lang: Language): void {
    this.currentLangSubject.next(lang);
    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem('agrima_lang', lang);
      this.updateHtmlAttributes(lang);
      this.startTranslationObserver(lang);
    }
  }

  translate(key: string): string {
    const lang = this.getCurrentLanguage();
    return this.translations[lang]?.[key] || this.translations['fr']?.[key] || key;
  }

  private updateHtmlAttributes(lang: Language): void {
    if (isPlatformBrowser(this.platformId)) {
      document.documentElement.lang = lang;
      if (lang === 'ar') {
        document.documentElement.dir = 'rtl';
        document.body.classList.add('rtl-layout');
      } else {
        document.documentElement.dir = 'ltr';
        document.body.classList.remove('rtl-layout');
      }
    }
  }

  // Real-time DOM scanning & text translation mechanism
  private translateDOM(lang: Language): void {
    if (!isPlatformBrowser(this.platformId)) return;
    
    // If French, restore normal text values
    const dict = this.pageTranslations[lang];
    const frDict = this.pageTranslations['en']; // We can use the keys to find original French text
    
    const walk = (node: Node) => {
      if (node.nodeType === Node.TEXT_NODE) {
        let text = node.nodeValue || '';
        const trimmed = text.trim();
        if (!trimmed) return;
        
        if (lang === 'fr') {
          // Restore French text from reverse lookup
          for (const [frKey, enVal] of Object.entries(frDict)) {
            if (trimmed === enVal) {
              node.nodeValue = text.replace(trimmed, frKey);
              return;
            }
          }
          const arDict = this.pageTranslations['ar'];
          for (const [frKey, arVal] of Object.entries(arDict)) {
            if (trimmed === arVal) {
              node.nodeValue = text.replace(trimmed, frKey);
              return;
            }
          }
        } else if (dict && dict[trimmed]) {
          node.nodeValue = text.replace(trimmed, dict[trimmed]);
        } else {
          // Substring lookup for composite sentences
          for (const [frKey, targetVal] of Object.entries(dict || {})) {
            if (trimmed.includes(frKey) && !trimmed.includes(targetVal)) {
              node.nodeValue = text.replace(frKey, targetVal);
            }
          }
        }
      } else if (node.nodeType === Node.ELEMENT_NODE) {
        const el = node as HTMLElement;
        if (['SCRIPT', 'STYLE', 'TEXTAREA', 'INPUT'].includes(el.tagName)) return;
        
        // Translate placeholders
        if (el.hasAttribute('placeholder')) {
          const ph = el.getAttribute('placeholder') || '';
          if (lang === 'fr') {
            for (const [frKey, enVal] of Object.entries(frDict)) {
              if (ph === enVal) el.setAttribute('placeholder', frKey);
            }
          } else if (dict && dict[ph]) {
            el.setAttribute('placeholder', dict[ph]);
          }
        }
        
        el.childNodes.forEach(walk);
      }
    };
    
    walk(document.body);
  }

  // Dynamic MutationObserver to automatically translate dynamic elements loaded on route change or REST APIs
  private startTranslationObserver(lang: Language): void {
    if (!isPlatformBrowser(this.platformId)) return;
    
    if (this.observer) {
      this.observer.disconnect();
    }
    
    // Initial sync translation
    this.translateDOM(lang);
    
    this.observer = new MutationObserver((mutations) => {
      let shouldTranslate = false;
      for (const m of mutations) {
        if (m.addedNodes.length > 0) {
          shouldTranslate = true;
          break;
        }
      }
      if (shouldTranslate) {
        // Run translation instantly, and a tiny bit later in case Angular rendering delay
        this.translateDOM(lang);
        setTimeout(() => this.translateDOM(lang), 50);
      }
    });
    
    this.observer.observe(document.body, {
      childList: true,
      subtree: true
    });
  }
}
