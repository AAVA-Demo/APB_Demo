(function() {
  'use strict';
  angular.module('creditCardApp.cardManagement').factory('TransactionService', ['$http', '$q', 'MockDataService', function($http, $q, MockDataService) {
    return {
      getCardWiseSpending: function() {
        return MockDataService.getTransactionSummary();
      }
    };
  }]);
})();