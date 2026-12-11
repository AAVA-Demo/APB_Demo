(function() {
  'use strict';
  angular.module('dashboard.module')
    .factory('transactionService', ['$http', '$q', transactionService]);
  function transactionService($http, $q) {
    const API_BASE = '/api';
    return {
      getMonthlySpend: (userId) => {
        return $http.get(`${API_BASE}/transactions/monthly`, {
          params: { userId: userId }
        }).then(response => {
          return response.data;
        }).catch(err => {
          console.error('Error fetching monthly spend:', err);
          return $q.reject(err);
        });
      },
      getTransactions: (userId, months = 12) => {
        return $http.get(`${API_BASE}/transactions`, {
          params: { userId: userId, months: months }
        }).then(response => {
          return response.data;
        }).catch(err => {
          console.error('Error fetching transactions:', err);
          return $q.reject(err);
        });
      }
    };
  }
})();