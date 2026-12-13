(function() {
  'use strict';
  angular.module('creditCardApp').constant('API_CONFIG', {
    baseUrl: 'https://api.creditcard.demo',
    endpoints: {
      cards: '/api/cards',
      cardsSummary: '/api/cards/summary',
      transactions: '/api/transactions',
      monthlySpend: '/api/transactions/monthly-spend'
    },
    timeout: 5000
  });
})();