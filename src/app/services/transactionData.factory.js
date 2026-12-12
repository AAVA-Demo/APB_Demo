(function() {
  'use strict';
  angular.module('creditCardApp').factory('TransactionDataFactory', ['$resource', function($resource) {
    return $resource('/api/transactions/categorized', {}, {
      getCategorizedTransactions: {method: 'GET', isArray: true, cache: true}
    });
  }]);
})();