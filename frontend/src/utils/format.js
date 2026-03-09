export const formatPrice = (amount) => {
  return new Intl.NumberFormat('en-UG', {
    style: 'currency',
    currency: 'UGX',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};

export const LOCATIONS = [
  'Kampala',
  'Entebbe',
  'Jinja',
  'Mbarara',
  'Gulu',
  'Fort Portal',
  'Mbale',
  'Entebbe Airport',
  'Kampala City Centre',
];

export const TIME_SLOTS = [
  '07:00', '07:30', '08:00', '08:30', '09:00', '09:30', '10:00', '10:30',
  '11:00', '11:30', '12:00', '12:30', '13:00', '13:30', '14:00', '14:30',
  '15:00', '15:30', '16:00', '16:30', '17:00', '17:30', '18:00', '18:30',
  '19:00', '19:30', '20:00', '20:30', '21:00', '21:30',
];

export const PAYMENT_METHODS = [
  { value: 'mtn-mobile-money', label: 'MTN Mobile Money' },
  { value: 'airtel-money', label: 'Airtel Money' },
  { value: 'bank-card', label: 'Bank Card (Visa/Mastercard)' },
  { value: 'cash', label: 'Cash on Pickup' },
];
