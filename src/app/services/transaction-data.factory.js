(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('TransactionDataFactory', ['$resource', 'API_ENDPOINT', function($resource, API_ENDPOINT) {
      return $resource(API_ENDPOINT + '/transactions/:id', { id: '@transactionId' }, {
        getTransactions: {
          method: 'GET',
          isArray: true,
          params: {
            cardId: '@cardId',
            startDate: '@startDate',
            endDate: '@endDate',
            category: '@category'
          }
        }
      });
    }]);
})();