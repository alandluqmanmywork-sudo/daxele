# Multi-Language and Multi-Currency Support

## Supported Languages (20+ terms each)

### 1. **English** (en)
- Full English interface with all terms translated

### 2. **Kurdish** (ku) 
- Sorani Kurdish with RTL text direction
- Terms include: daşbord, داواکاری, بەکارهێنەر, etc.

### 3. **Arabic** (ar)
- Modern Standard Arabic with RTL text direction  
- Terms include: لوحة التحكم، الطلبات، المستخدمون, etc.

Each language has 20+ translated terms covering:
- Login page
- Admin dashboard
- User dashboard
- Orders management
- User management
- Revenue tracking
- Navigation labels

---

## Supported Currencies (10 options)

### 1. **USD** - US Dollar ($)
### 2. **IQD** - Iraqi Dinar (د.ع)
### 3. **EUR** - Euro (€)
### 4. **AED** - UAE Dirham (د.إ)
### 5. **SAR** - Saudi Riyal (﷼)
### 6. **KWD** - Kuwaiti Dinar (د.ك)
### 7. **JOD** - Jordanian Dinar (د.ا)
### 8. **GBP** - British Pound (£)
### 9. **SYP** - Syrian Pound (£)
### 10. **LBP** - Lebanese Pound (£)

---

## Features

### 🌍 Multi-Language Support
- Language selector on every page (Login, Admin, User Dashboard)
- Automatic text direction (LTR for English, RTL for Arabic/Kurdish)
- All UI elements dynamically translated
- Language preference saved in browser

### 💱 Multi-Currency Support
- Currency selector on every page
- All amounts display with correct currency symbol
- Automatic format: `symbol + amount`
- Currency preference saved in browser

### 📱 Responsive Design
- Language/Currency selectors work on mobile
- RTL layout properly adjusted
- All pages responsive in all languages

---

## How to Use

### Changing Language
1. Look for the **language dropdown** at top of page
2. Select: **English**, **کوردی** (Kurdish), or **العربية** (Arabic)
3. Page automatically updates with new language

### Changing Currency
1. Look for the **currency dropdown** on the same area
2. Select any of 10 currencies
3. All amounts now show in selected currency

### Your Preferences Are Saved
- Once you select a language, it stays until you change it
- Once you select a currency, it stays until you change it
- Preferences saved in browser storage

---

## Translation Files

All translations are in: `js/languages.js`

To add more languages:
1. Add new language code to translations object
2. Add all 20+ terms for that language
3. Add currency names in each language
4. Done! Select it in the dropdown

---

## RTL Support (Arabic & Kurdish)

- Text automatically right-aligns
- UI elements reposition for RTL
- Form inputs work correctly
- Tables properly aligned
- All responsive layouts work

---

## Example Usage

### Display Amount in Current Currency
```javascript
formatCurrency(150)  // Returns: "$150.00" (if USD)
                     // Returns: "د.ع150.00" (if IQD)
```

### Get Current Settings
```javascript
currentLanguage  // "en", "ku", or "ar"
currentCurrency  // "USD", "IQD", etc.
getCurrencySymbol()  // Returns symbol for current currency
```

---

## Testing

1. **Test Languages**: Select each language and verify all text updates
2. **Test Currencies**: Select each currency and check amount formats
3. **Test RTL**: Verify Arabic/Kurdish pages display correctly
4. **Test Mobile**: Check selectors work on small screens
5. **Test Persistence**: Close and reopen - settings should remain

