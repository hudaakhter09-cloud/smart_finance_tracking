export interface CurrencyOption {
  code: string;
  symbol: string;
  label: string;
  region: string;
}

export const ALL_CURRENCIES: CurrencyOption[] = [
  { code: 'GBP', symbol: '£', label: 'GBP (£) - British Pound', region: 'United Kingdom' },
  { code: 'USD', symbol: '$', label: 'USD ($) - US Dollar', region: 'United States' },
  { code: 'EUR', symbol: '€', label: 'EUR (€) - Eurozone', region: 'European Union' },
  { code: 'INR', symbol: '₹', label: 'INR (₹) - Indian Rupee', region: 'India' },
  { code: 'CAD', symbol: '$', label: 'CAD ($) - Canadian Dollar', region: 'Canada' },
  { code: 'AUD', symbol: '$', label: 'AUD ($) - Australian Dollar', region: 'Australia' },
  { code: 'JPY', symbol: '¥', label: 'JPY (¥) - Japanese Yen', region: 'Japan' },
  { code: 'CHF', symbol: 'CHF', label: 'CHF - Swiss Franc', region: 'Switzerland' },
  { code: 'CNY', symbol: '¥', label: 'CNY (¥) - Chinese Yuan', region: 'China' },
  { code: 'SGD', symbol: 'S$', label: 'SGD (S$) - Singapore Dollar', region: 'Singapore' },
  { code: 'NZD', symbol: '$', label: 'NZD ($) - New Zealand Dollar', region: 'New Zealand' },
  { code: 'HKD', symbol: 'HK$', label: 'HKD (HK$) - Hong Kong Dollar', region: 'Hong Kong' },
  { code: 'SEK', symbol: 'kr', label: 'SEK (kr) - Swedish Krona', region: 'Sweden' },
  { code: 'NOK', symbol: 'kr', label: 'NOK (kr) - Norwegian Krone', region: 'Norway' },
  { code: 'DKK', symbol: 'kr', label: 'DKK (kr) - Danish Krone', region: 'Denmark' },
  { code: 'MXN', symbol: '$', label: 'MXN ($) - Mexican Peso', region: 'Mexico' },
  { code: 'BRL', symbol: 'R$', label: 'BRL (R$) - Brazilian Real', region: 'Brazil' },
  { code: 'RUB', symbol: '₽', label: 'RUB (₽) - Russian Ruble', region: 'Russia' },
  { code: 'ZAR', symbol: 'R', label: 'ZAR (R) - South African Rand', region: 'South Africa' },
  { code: 'TRY', symbol: '₺', label: 'TRY (₺) - Turkish Lira', region: 'Turkey' },
  { code: 'AED', symbol: 'AED', label: 'AED - UAE Dirham', region: 'United Arab Emirates' },
  { code: 'SAR', symbol: 'SAR', label: 'SAR - Saudi Riyal', region: 'Saudi Arabia' },
  { code: 'KRW', symbol: '₩', label: 'KRW (₩) - South Korean Won', region: 'South Korea' },
  { code: 'MYR', symbol: 'RM', label: 'MYR (RM) - Malaysian Ringgit', region: 'Malaysia' },
  { code: 'IDR', symbol: 'Rp', label: 'IDR (Rp) - Indonesian Rupiah', region: 'Indonesia' },
  { code: 'THB', symbol: '฿', label: 'THB (฿) - Thai Baht', region: 'Thailand' },
  { code: 'PHP', symbol: '₱', label: 'PHP (₱) - Philippine Peso', region: 'Philippines' },
  { code: 'PKR', symbol: 'Rs', label: 'PKR (Rs) - Pakistani Rupee', region: 'Pakistan' },
  { code: 'EGP', symbol: 'E£', label: 'EGP (E£) - Egyptian Pound', region: 'Egypt' },
  { code: 'NGN', symbol: '₦', label: 'NGN (₦) - Nigerian Naira', region: 'Nigeria' },
  { code: 'KES', symbol: 'KSh', label: 'KES (KSh) - Kenyan Shilling', region: 'Kenya' },
  { code: 'PLN', symbol: 'zł', label: 'PLN (zł) - Polish Zloty', region: 'Poland' },
  { code: 'HUF', symbol: 'Ft', label: 'HUF (Ft) - Hungarian Forint', region: 'Hungary' },
  { code: 'CZK', symbol: 'Kč', label: 'CZK (Kč) - Czech Koruna', region: 'Czech Republic' },
  { code: 'ILS', symbol: '₪', label: 'ILS (₪) - Israeli Shekel', region: 'Israel' },
  { code: 'CLP', symbol: '$', label: 'CLP ($) - Chilean Peso', region: 'Chile' },
  { code: 'COP', symbol: '$', label: 'COP ($) - Colombian Peso', region: 'Colombia' },
  { code: 'ARS', symbol: '$', label: 'ARS ($) - Argentine Peso', region: 'Argentina' },
  { code: 'VND', symbol: '₫', label: 'VND (₫) - Vietnamese Dong', region: 'Vietnam' },
  { code: 'BDT', symbol: '৳', label: 'BDT (৳) - Bangladeshi Taka', region: 'Bangladesh' },
];
