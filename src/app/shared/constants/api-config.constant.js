(function() {
  'use strict';
  angular.module('creditCardApp')
    .constant('API_CONFIG', {
      baseUrl: 'https://api.creditcard.demo',
      endpoints: {
        dashboard: '/api/dashboard/kpis',
        cards: '/api/cards',
        transactions: '/api/analytics/transactions'
      },
      timeout: 30000
    });
})();