(function() {
  'use strict';
  angular.module('creditCardApp')
    .constant('API_ENDPOINTS', {
      CREDIT_CARDS: '/api/creditcards',
      USER_CARDS: '/api/users/:userId/cards',
      CARD_SPEND_ANALYSIS: '/api/cards/:cardId/spend-analysis',
      TRANSACTIONS: '/api/transactions',
      MONTHLY_SUMMARY: '/api/transactions/monthly-summary',
      AUTH_VALIDATE: '/api/auth/validate'
    });
})();