(function() {
  'use strict';
  angular.module('creditCardApp.analytics').factory('TransactionDataService', ['$http', '$q', 'MockDataService', function($http, $q, MockDataService) {
    return {
      fetchTransactions: function() {
        return MockDataService.getTransactions();
      }
    };
  }]);
})();