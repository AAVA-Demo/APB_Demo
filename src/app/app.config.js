(function() {
  'use strict';
  angular.module('creditCardApp')
    .constant('API_CONFIG', {
      baseUrl: '/api',
      endpoints: {
        cardsSummary: '/cards/summary',
        cards: '/cards',
        cardTransactions: '/cards/:id/transactions',
        transactions: '/transactions',
        dashboardKpis: '/dashboard/kpis'
      },
      refreshInterval: 60000
    });
})();