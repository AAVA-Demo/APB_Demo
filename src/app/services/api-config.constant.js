(function() {
  'use strict';
  angular.module('creditCardApp')
    .constant('API_CONFIG', {
      baseUrl: 'https://api.creditcard.demo',
      endpoints: {
        cards: '/api/cards',
        transactions: '/api/transactions',
        userProfile: '/api/user/profile'
      }
    });
})();