(function() {
  'use strict';
  angular.module('analyticsModule')
    .factory('transactionDataFactory', ['$http', '$q', 'API_ENDPOINTS', function($http, $q, API_ENDPOINTS) {
      return {
        fetchTransactions: function() {
          return $http.get(API_ENDPOINTS.TRANSACTIONS)
            .then(function(response) {
              return response.data;
            })
            .catch(function(err) {
              console.error('Error fetching transactions:', err);
              return $q.reject(err);
            });
        }
      };
    }]);
})();