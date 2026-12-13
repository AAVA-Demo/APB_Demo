(function() {
  'use strict';
  angular.module('cardManagement.module')
    .factory('TransactionFactory', ['$resource', 'API_CONFIG', function($resource, API_CONFIG) {
      return $resource(API_CONFIG.baseUrl + API_CONFIG.endpoints.transactions + '/:transactionId', {transactionId: '@transactionId'}, {
        query: {method: 'GET', isArray: true},
        getByCard: {method: 'GET', isArray: true, params: {cardId: '@cardId'}}
      });
    }]);
})();