(function() {
  'use strict';
  angular.module('creditCardApp').service('TransactionProcessingService', ['$http', '$q', 'API_CONFIG', function($http, $q, API_CONFIG) {
    var service = this;
    service.getTransactionSummary = function() {
      return $http.get(API_CONFIG.baseUrl + API_CONFIG.endpoints.summary)
        .then(function(response) {
          return response.data;
        })
        .catch(function(error) {
          console.error('Error fetching transaction summary:', error);
          return $q.reject(error);
        });
    };
  }]);
})();