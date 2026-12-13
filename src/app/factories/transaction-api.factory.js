(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('TransactionAPIFactory', ['$http', '$q', 'API_CONFIG', function($http, $q, API_CONFIG) {
      const factory = {};
      factory.fetchTransactions = function(dateRange) {
        const params = {
          startDate: dateRange.startDate,
          endDate: dateRange.endDate
        };
        return $http.get(API_CONFIG.baseUrl + API_CONFIG.endpoints.transactions, { params: params })
          .then(function(response) {
            return response.data;
          })
          .catch(function(error) {
            console.error('Error fetching transactions:', error);
            return $q.reject(error);
          });
      };
      return factory;
    }]);
})();