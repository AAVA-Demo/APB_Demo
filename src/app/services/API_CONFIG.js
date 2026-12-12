(function() {
  'use strict';
  angular.module('creditCardApp').constant('API_CONFIG', {
    BASE_URL: 'https://api.creditcard.demo',
    ENDPOINTS: {
      CARDS_SUMMARY: '/api/cards/summary',
      TRANSACTIONS_SUMMARY: '/api/transactions/summary',
      CARDS: '/api/cards',
      TRANSACTIONS: '/api/transactions'
    },
    TIMEOUT: 5000
  });
})();