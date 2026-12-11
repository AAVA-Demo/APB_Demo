(function() {
  'use strict';
  angular.module('creditCardApp')
    .constant('API_CONFIG', {
      baseUrl: '/api',
      endpoints: {
        dashboard: '/dashboard/kpis',
        cards: '/cards',
        userCards: '/cards/user',
        cardDetails: '/cards/{cardId}/details',
        transactions: '/transactions'
      },
      timeout: 10000
    });
})();