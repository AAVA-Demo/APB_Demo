(function() {
  'use strict';
  angular.module('creditCardApp').factory('TransactionFactory', ['$resource', function($resource) {
    return $resource('/api/transactions/:action', {}, {
      getSummary: {
        method: 'GET',
        params: {action: 'summary'},
        cache: true
      },
      getTransactions: {
        method: 'GET',
        isArray: true,
        cache: true
      },
      getCardSpending: {
        method: 'GET',
        params: {action: 'summary'},
        isArray: true,
        cache: true
      }
    });
  }]);
})();