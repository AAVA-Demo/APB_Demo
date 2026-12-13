(function() {
  'use strict';
  angular.module('dashboard.module')
    .factory('TransactionDataFactory', ['$resource', 'API_CONFIG', function($resource, API_CONFIG) {
      return $resource(API_CONFIG.baseUrl + API_CONFIG.endpoints.transactions + '/:transactionId', {transactionId: '@transactionId'}, {
        query: {method: 'GET', isArray: true, cache: false},
        get: {method: 'GET', cache: false}
      });
    }]);
})();