(function() {
  'use strict';
  angular.module('creditCardApp').constant('API_CONFIG', {
    baseUrl: '/api',
    endpoints: {
      cards: '/cards',
      transactions: '/transactions',
      user: '/user',
      summary: '/transactions/summary'
    }
  });
})();