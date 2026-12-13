(function() {
  'use strict';
  angular.module('creditCardApp')
    .constant('API_CONFIG', {
      baseUrl: 'https://api.creditcard.demo.com',
      endpoints: {
        cards: '/api/cards',
        transactions: '/api/transactions',
        monthlySpend: '/api/transactions/monthly'
      },
      timeout: 5000
    });
})();