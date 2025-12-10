export const PAYMENT_METHODS = {
  BKASH: 'bkash',
  NAGAD: 'nagad',
  ROCKET: 'rocket',
  VISA: 'visa',
  MASTER_CARD: 'mastercard',
  AMERICAN_EXPRESS: 'amex',
  PAYPAL: 'paypal',
  STRIPE: 'stripe',
};

export const PAYMENT_METHOD_DETAILS = {
  [PAYMENT_METHODS.BKASH]: {
    name: 'bKash',
    icon: 'bkash-icon.svg',
    enabled: true,
  },
  [PAYMENT_METHODS.NAGAD]: {
    name: 'Nagad',
    icon: 'nagad-icon.svg',
    enabled: true,
  },
  [PAYMENT_METHODS.ROCKET]: {
    name: 'Rocket',
    icon: 'rocket-icon.svg',
    enabled: true,
  },
  [PAYMENT_METHODS.VISA]: {
    name: 'Visa',
    icon: 'visa-icon.svg',
    enabled: true,
  },
  [PAYMENT_METHODS.MASTER_CARD]: {
    name: 'Master Card',
    icon: 'mastercard-icon.svg',
    enabled: true,
  },
  [PAYMENT_METHODS.AMERICAN_EXPRESS]: {
    name: 'American Express',
    icon: 'amex-icon.svg',
    enabled: true,
  },
  [PAYMENT_METHODS.PAYPAL]: {
    name: 'PayPal',
    icon: 'paypal-icon.svg',
    enabled: true,
  },
  [PAYMENT_METHODS.STRIPE]: {
    name: 'Stripe',
    icon: 'stripe-icon.svg',
    enabled: true,
  },
};

export default PAYMENT_METHODS;