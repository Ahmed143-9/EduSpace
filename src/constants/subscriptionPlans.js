export const SUBSCRIPTION_PLANS = {
  FREE: 'free',
  BASIC: 'basic',
  PREMIUM: 'premium',
  ENTERPRISE: 'enterprise',
};

export const SUBSCRIPTION_PLAN_DETAILS = {
  [SUBSCRIPTION_PLANS.FREE]: {
    id: SUBSCRIPTION_PLANS.FREE,
    name: 'Free Plan',
    price: 0,
    duration: 'Forever',
    features: [
      'Access to basic courses',
      'Limited library resources',
      'Community support',
      'Up to 5 quizzes per month',
    ],
    limitations: [
      'No access to premium courses',
      'Limited exam attempts',
      'No certificate generation',
    ],
  },
  [SUBSCRIPTION_PLANS.BASIC]: {
    id: SUBSCRIPTION_PLANS.BASIC,
    name: 'Basic Plan',
    price: 9.99,
    duration: 'Monthly',
    features: [
      'Access to all courses',
      'Full library access',
      'Email support',
      'Unlimited quizzes',
      'Downloadable resources',
      'Certificate generation',
    ],
    limitations: [
      'Limited exam attempts',
      'No live classes',
    ],
  },
  [SUBSCRIPTION_PLANS.PREMIUM]: {
    id: SUBSCRIPTION_PLANS.PREMIUM,
    name: 'Premium Plan',
    price: 19.99,
    duration: 'Monthly',
    features: [
      'All Basic features',
      'Unlimited exam attempts',
      'Live classes access',
      'Priority support',
      'Personalized learning path',
      'Offline content access',
      'Advanced analytics',
    ],
    limitations: [
      'Limited 1-on-1 sessions',
    ],
  },
  [SUBSCRIPTION_PLANS.ENTERPRISE]: {
    id: SUBSCRIPTION_PLANS.ENTERPRISE,
    name: 'Enterprise Plan',
    price: 49.99,
    duration: 'Monthly',
    features: [
      'All Premium features',
      'Unlimited 1-on-1 sessions',
      'Custom course creation',
      'Team collaboration tools',
      'Dedicated account manager',
      'API access',
      'Custom integrations',
    ],
    limitations: [],
  },
};

export default SUBSCRIPTION_PLANS;