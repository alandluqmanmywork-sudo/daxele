// Multi-language support
const translations = {
    en: {
        // Login Page
        loginTitle: "Restaurant Management",
        username: "Username",
        password: "Password",
        forgotPassword: "Forget Password?",
        login: "Login",
        invalidCredentials: "Invalid username or password",
        pleaseEnter: "Please enter both username and password",
        
        // Admin Dashboard
        adminDashboard: "Admin Dashboard",
        welcomeAdmin: "Admin:",
        menu: "MENU",
        dashboard: "Dashboard",
        orders: "Orders",
        users: "Users",
        logout: "Logout",
        
        // Dashboard Stats
        totalUsers: "Totale Users",
        monthlyOrders: "Monthly Orders",
        totalRevenue: "Total Revenue",
        systemActive: "System Active",
        new: "NEW!",
        
        // Detail Views
        allUsers: "All Users",
        username_label: "Username",
        createdDate: "Created Date",
        status: "Status",
        active: "Active",
        close: "Close",
        
        monthlyOrdersView: "Monthly Orders",
        userName: "User Name",
        itemName: "Item Name",
        date: "Date",
        amount: "Amount",
        noOrdersFound: "No completed orders",
        noUsersFound: "No users created yet",
        
        revenueDetails: "Revenue Details",
        totalOrdersCount: "Total Orders",
        totalRevenueAmount: "Total Revenue",
        averageOrder: "Average Order",
        noRevenueData: "No revenue data",
        
        // Orders Section
        pendingOrders: "Pending Orders",
        noPendingOrders: "No pending orders",
        user: "User:",
        item: "Item:",
        wasl: "✓ Wasl",
        delete: "✕ Delete",
        deleteConfirm: "Are you sure you want to delete this order?",
        
        // Add User
        addNewUser: "Add New User",
        generatePassword: "Generate password",
        addUser: "Add User",
        userCreatedSuccess: "created successfully! Password:",
        userAlreadyExists: "User already exists!",
        fillAllFields: "Please fill in all fields",
        deleteUserConfirm: "Are you sure you want to delete user",
        
        // User Dashboard
        myOrders: "My Orders",
        addNewOrder: "Add New Order",
        yourOrders: "Your Orders",
        orderAdded: "Order added successfully!",
        pending: "Pending",
        home: "Home",
        
        // Currencies
        currency: "Currency",
        selectCurrency: "Select Currency",
    },
    ku: {
        // Login Page
        loginTitle: "سیستەمی بەڕێوەبردنی ڕستۆران",
        username: "ناوی بەکارهێنەر",
        password: "تێپەڕوشە",
        forgotPassword: "تێپەڕوشە بیرچوو؟",
        login: "چوونەژوورەوە",
        invalidCredentials: "ناوی بەکارهێنەر یان تێپەڕوشە هەڵە",
        pleaseEnter: "تکایە هەردووک ناوی بەکارهێنەر و تێپەڕوشە بنووسە",
        
        // Admin Dashboard
        adminDashboard: "داشبۆردی بەڕێوەبەری",
        welcomeAdmin: "بەڕێوەبەر:",
        menu: "مێنیو",
        dashboard: "داشبۆرد",
        orders: "داواکاریەکان",
        users: "بەکارهێنەران",
        logout: "دەرچوون",
        
        // Dashboard Stats
        totalUsers: "کۆی بەکارهێنەران",
        monthlyOrders: "داواکاریەکانی مانگ",
        totalRevenue: "کۆی هاتووچۆ",
        systemActive: "سیستەم چالاکە",
        new: "نوێ!",
        
        // Detail Views
        allUsers: "هەموو بەکارهێنەران",
        username_label: "ناوی بەکارهێنەر",
        createdDate: "بەرواری دروستکردن",
        status: "دۆخ",
        active: "چالاک",
        close: "داخستن",
        
        monthlyOrdersView: "داواکاریەکانی مانگ",
        userName: "ناوی بەکارهێنەر",
        itemName: "ناوی توێی",
        date: "بەروار",
        amount: "بڕ",
        noOrdersFound: "هیچ داواکاری تێدا نیە",
        noUsersFound: "هیچ بەکارهێنەرێک دروست نەکراوە",
        
        revenueDetails: "زانیاری هاتووچۆ",
        totalOrdersCount: "کۆی داواکاریەکان",
        totalRevenueAmount: "کۆی هاتووچۆ",
        averageOrder: "میانگین داواکاری",
        noRevenueData: "هیچ زانیاری هاتووچۆ نیە",
        
        // Orders Section
        pendingOrders: "داواکاریەکانی چاوەڕێ",
        noPendingOrders: "هیچ داواکاری چاوەڕێ نیە",
        user: "بەکارهێنەر:",
        item: "توێ:",
        wasl: "✓ ڤاسڵ",
        delete: "✕ سڕینەوە",
        deleteConfirm: "ئایا دڵنیایت کە ئەم داواکاریە سڕی؟",
        
        // Add User
        addNewUser: "زیادکردنی بەکارهێنەری نوێ",
        generatePassword: "تێپەڕوشە دروستبکە",
        addUser: "زیادکردنی بەکارهێنەر",
        userCreatedSuccess: "بە سەرکەوتویی دروست کرا! تێپەڕوشە:",
        userAlreadyExists: "ئەم بەکارهێنەرە پێشتر هەبووە!",
        fillAllFields: "تکایە هەموو خانەکان پڕ بکە",
        deleteUserConfirm: "ئایا دڵنیایت کە ئەم بەکارهێنەرە سڕی",
        
        // User Dashboard
        myOrders: "داواکاریەکانی من",
        addNewOrder: "زیادکردنی داواکاری نوێ",
        yourOrders: "داواکاریەکانی تۆ",
        orderAdded: "داواکاری بە سەرکەوتویی زیادکرا!",
        pending: "چاوەڕێ",
        home: "ماڵەوە",
        
        // Currencies
        currency: "دراو",
        selectCurrency: "دراو هەڵبژێرە",
    },
    ar: {
        // Login Page
        loginTitle: "نظام إدارة المطعم",
        username: "اسم المستخدم",
        password: "كلمة المرور",
        forgotPassword: "هل نسيت كلمة المرور؟",
        login: "دخول",
        invalidCredentials: "اسم المستخدم أو كلمة المرور غير صحيحة",
        pleaseEnter: "يرجى إدخال اسم المستخدم وكلمة المرور",
        
        // Admin Dashboard
        adminDashboard: "لوحة تحكم المسؤول",
        welcomeAdmin: "المسؤول:",
        menu: "القائمة",
        dashboard: "لوحة التحكم",
        orders: "الطلبات",
        users: "المستخدمون",
        logout: "تسجيل الخروج",
        
        // Dashboard Stats
        totalUsers: "إجمالي المستخدمين",
        monthlyOrders: "الطلبات الشهرية",
        totalRevenue: "إجمالي الإيرادات",
        systemActive: "النظام نشط",
        new: "جديد!",
        
        // Detail Views
        allUsers: "جميع المستخدمين",
        username_label: "اسم المستخدم",
        createdDate: "تاريخ الإنشاء",
        status: "الحالة",
        active: "نشط",
        close: "إغلاق",
        
        monthlyOrdersView: "الطلبات الشهرية",
        userName: "اسم المستخدم",
        itemName: "اسم العنصر",
        date: "التاريخ",
        amount: "المبلغ",
        noOrdersFound: "لم يتم العثور على طلبات",
        noUsersFound: "لم يتم إنشاء مستخدمين بعد",
        
        revenueDetails: "تفاصيل الإيرادات",
        totalOrdersCount: "إجمالي الطلبات",
        totalRevenueAmount: "إجمالي الإيرادات",
        averageOrder: "متوسط الطلب",
        noRevenueData: "لا توجد بيانات إيرادات",
        
        // Orders Section
        pendingOrders: "الطلبات المعلقة",
        noPendingOrders: "لا توجد طلبات معلقة",
        user: "المستخدم:",
        item: "العنصر:",
        wasl: "✓ قبول",
        delete: "✕ حذف",
        deleteConfirm: "هل أنت متأكد من رغبتك في حذف هذا الطلب؟",
        
        // Add User
        addNewUser: "إضافة مستخدم جديد",
        generatePassword: "إنشاء كلمة مرور",
        addUser: "إضافة مستخدم",
        userCreatedSuccess: "تم الإنشاء بنجاح! كلمة المرور:",
        userAlreadyExists: "هذا المستخدم موجود بالفعل!",
        fillAllFields: "يرجى ملء جميع الحقول",
        deleteUserConfirm: "هل أنت متأكد من رغبتك في حذف المستخدم",
        
        // User Dashboard
        myOrders: "طلباتي",
        addNewOrder: "إضافة طلب جديد",
        yourOrders: "طلباتك",
        orderAdded: "تم إضافة الطلب بنجاح!",
        pending: "معلق",
        home: "الرئيسية",
        
        // Currencies
        currency: "العملة",
        selectCurrency: "اختر العملة",
    }
};

// Currency configurations
const currencies = {
    IQD: { symbol: "د.ع", name: "Iraqi Dinar", nameAr: "الدينار العراقي", nameKu: "دینار عێراقی" },
    USD: { symbol: "$", name: "US Dollar", nameAr: "الدولار الأمريكي", nameKu: "دۆلاری ئەمریکی" },
    EUR: { symbol: "€", name: "Euro", nameAr: "اليورو", nameKu: "یورۆ" },
    GBP: { symbol: "£", name: "British Pound", nameAr: "الجنيه الإسترليني", nameKu: "پاوندی بریتانی" },
    AED: { symbol: "د.إ", name: "UAE Dirham", nameAr: "درهم إماراتي", nameKu: "درهمی یونایتڕ" },
    SAR: { symbol: "﷼", name: "Saudi Riyal", nameAr: "الريال السعودي", nameKu: "ریاڵی سعودی" },
    KWD: { symbol: "د.ك", name: "Kuwaiti Dinar", nameAr: "الدينار الكويتي", nameKu: "دینار کوێتی" },
    JOD: { symbol: "د.ا", name: "Jordanian Dinar", nameAr: "الدينار الأردني", nameKu: "دینار ئوردنی" },
    SYP: { symbol: "£", name: "Syrian Pound", nameAr: "الليرة السورية", nameKu: "لیرە سوری" },
    LBP: { symbol: "£", name: "Lebanese Pound", nameAr: "الليرة اللبنانية", nameKu: "لیرە لوبنانی" },
};

// Current language and currency
let currentLanguage = localStorage.getItem('appLanguage') || 'en';
let currentCurrency = localStorage.getItem('appCurrency') || 'USD';

// Get translation function
function t(key) {
    return translations[currentLanguage]?.[key] || key;
}

// Set language
function setLanguage(lang) {
    currentLanguage = lang;
    localStorage.setItem('appLanguage', lang);
    
    // Update HTML direction for RTL languages
    if (lang === 'ar' || lang === 'ku') {
        document.documentElement.dir = 'rtl';
        document.body.dir = 'rtl';
    } else {
        document.documentElement.dir = 'ltr';
        document.body.dir = 'ltr';
    }
    
    // Update all text elements immediately
    updateAllText();
}

// Update all text elements on the page
function updateAllText() {
    // Update language selector
    const langSelect = document.getElementById('languageSelect');
    if (langSelect) {
        langSelect.value = currentLanguage;
    }
    
    // Update all elements with data-i18n attribute
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        el.textContent = t(key);
    });
    
    // Update all input placeholders with data-i18n-placeholder
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        el.placeholder = t(key);
    });
    
    // Update all button values with data-i18n-value
    document.querySelectorAll('[data-i18n-value]').forEach(el => {
        const key = el.getAttribute('data-i18n-value');
        el.value = t(key);
    });
}

// Set currency
function setCurrency(curr) {
    currentCurrency = curr;
    localStorage.setItem('appCurrency', curr);
    
    // Update currency selector
    const currSelect = document.getElementById('currencySelect');
    if (currSelect) {
        currSelect.value = currentCurrency;
    }
    
    // Update all currency displays immediately
    updateAllCurrencyDisplays();
    updateCurrencyInTables();
}

// Get currency symbol
function getCurrencySymbol() {
    return currencies[currentCurrency]?.symbol || currentCurrency;
}

// Format currency
function formatCurrency(amount) {
    return getCurrencySymbol() + parseFloat(amount).toFixed(2);
}

// Update all currency displays
function updateAllCurrencyDisplays() {
    const elements = document.querySelectorAll('[data-currency]');
    elements.forEach(el => {
        el.textContent = formatCurrency(el.dataset.currency);
    });
}

// Update currency in all tables
function updateCurrencyInTables() {
    // Update pending orders
    const pendingOrders = JSON.parse(localStorage.getItem('pendingOrders') || '[]');
    const completedOrders = JSON.parse(localStorage.getItem('completedOrders') || '[]');
    
    // Reload tables with new currency format
    if (typeof loadPendingOrders === 'function') {
        loadPendingOrders();
    }
    if (typeof loadMonthlyOrders === 'function') {
        loadMonthlyOrders();
    }
    if (typeof loadDashboardData === 'function') {
        loadDashboardData();
    }
    if (typeof loadUserOrders === 'function') {
        loadUserOrders();
    }
}

// Initialize language/currency
window.addEventListener('DOMContentLoaded', function() {
    // Set initial direction
    if (currentLanguage === 'ar' || currentLanguage === 'ku') {
        document.documentElement.dir = 'rtl';
        document.body.dir = 'rtl';
    }
    
    // Update all text on load
    updateAllText();
    
    // Set currency selector
    const currSelect = document.getElementById('currencySelect');
    if (currSelect) {
        currSelect.value = currentCurrency;
    }
});
