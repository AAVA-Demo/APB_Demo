(function() {
  'use strict';
  angular.module('analytics.module')
    .factory('transactionService', ['$http', '$q', transactionService]);
  function transactionService($http, $q) {
    const API_BASE = '/api';
    const cachedTransactions = {};
    return {
      getTransactions: (userId, months = 12) => {
        const cacheKey = `${userId}_${months}`;
        if (cachedTransactions[cacheKey]) {
          return $q.resolve(cachedTransactions[cacheKey]);
        }
        return $http.get(`${API_BASE}/transactions`, {
          params: { userId: userId, months: months }
        }).then(response => {
          cachedTransactions[cacheKey] = response.data;
          return response.data;
        }).catch(err => {
          console.error('Error fetching transactions:', err);
          return $q.reject(err);
        });
      }
    };
  }
})();