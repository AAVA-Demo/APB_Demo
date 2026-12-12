(function() {
  'use strict';
  angular.module('creditCardApp').factory('TransactionFactory', ['$resource', function($resource) {
    return $resource('/api/transactions/history', {}, {
      getHistory: {method: 'GET', isArray: true, cache: true}
    });
  }]);
})();