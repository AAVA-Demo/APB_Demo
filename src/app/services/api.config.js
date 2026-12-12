angular.module('creditCardApp').constant('API_CONFIG', {
  BASE_URL: '/api',
  ENDPOINTS: {
    CREDIT_CARDS: '/creditcards',
    TRANSACTIONS: '/transactions',
    ANALYTICS_CATEGORY: '/analytics/category',
    ANALYTICS_TRENDS: '/analytics/trends',
    ANALYTICS_CARD: '/analytics/card'
  },
  REFRESH_INTERVAL: 30000
});