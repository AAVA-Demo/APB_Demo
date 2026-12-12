(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('TransactionDataFactory', ['$http', '$q', 'API_CONFIG', function($http, $q, API_CONFIG) {
      const baseUrl = API_CONFIG.baseUrl + API_CONFIG.endpoints.transactions;
      return {
        getTransactions: function(filters, page, limit) {
          filters = filters || {};
          page = page || 1;
          limit = limit || 100;
          const params = angular.extend({}, filters, { page: page, limit: limit });
          return $http.get(baseUrl, { params: params })
            .then(function(response) {
              return response.data;
            })
            .catch(function(error) {
              console.error('Error fetching transactions:', error);
              return $q.reject(error);
            });
        },
        getTransactionsByDateRange: function(startDate, endDate) {
          return $http.get(baseUrl, {
            params: {
              startDate: startDate,
              endDate: endDate
            }
          })
            .then(function(response) {
              return response.data;
            })
            .catch(function(error) {
              console.error('Error fetching transactions by date range:', error);
              return $q.reject(error);
            });
        }
      };
    }]);
})();