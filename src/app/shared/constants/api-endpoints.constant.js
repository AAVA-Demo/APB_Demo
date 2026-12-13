(function() {
  'use strict';
  angular.module('creditCardApp')
    .constant('API_ENDPOINTS', {
      BASE_URL: '/api',
      CARDS: '/api/cards',
      TRANSACTIONS: '/api/transactions',
      CARD_ANALYTICS: '/api/cards/:cardId/analytics'
    });
})();