(function() {
  'use strict';
  angular.module('creditCardApp')
    .constant('apiEndpoints', {
      kpis: '/api/kpis',
      cards: '/api/cards',
      monthlyTransactions: '/api/transactions/monthly',
      spendAnalysis: '/api/cards/spend-analysis',
      transactions: '/api/transactions',
      categorization: '/api/transactions/categorize'
    });
})();