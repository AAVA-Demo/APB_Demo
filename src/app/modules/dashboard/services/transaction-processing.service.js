(function() {
  'use strict';
  angular.module('app.dashboard')
    .factory('TransactionProcessingService', ['$http', '$q', function($http, $q) {
      return {
        getTransactionSummary: function() {
          return $http.get('/api/transactions/summary')
            .then(function(response) {
              return response.data;
            })
            .catch(function(error) {
              console.error('Error fetching transaction summary:', error);
              return $q.reject(error);
            });
        }
      };
    }]);
})();