(function() {
  'use strict';
  angular.module('creditCardApp').factory('CardApiFactory', ['$resource', function($resource) {
    return $resource('/api/cards/:cardId', {cardId: '@cardId'}, {
      query: {method: 'GET', isArray: true},
      get: {method: 'GET'},
      getTransactions: {method: 'GET', url: '/api/cards/:cardId/transactions', isArray: true}
    });
  }]);
})();