(function() {
  'use strict';
  angular.module('creditCardApp')
    .constant('API_ENDPOINTS', {
      BASE_URL: 'https://api.creditcard.demo',
      CARDS: '/api/cards',
      TRANSACTIONS: '/api/transactions',
      MONTHLY_SPEND: '/api/transactions/monthly',
      AUTH_VALIDATE: '/api/auth/validate'
    });
})();