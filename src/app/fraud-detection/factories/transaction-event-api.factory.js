(function() {
  'use strict';
  angular.module('fraudAlertApp').factory('TransactionEventAPI', ['$http', 'ConfigService', function($http, ConfigService) {
    var baseUrl = '/api/transaction-events';
    return {
      getTransactionEvents: function() {
        return $http.get(baseUrl).then(function(response) {
          return response.data;
        });
      },
      getTransactionById: function(transactionId) {
        return $http.get(baseUrl + '/' + transactionId).then(function(response) {
          return response.data;
        });
      }
    };
  }]);
})();