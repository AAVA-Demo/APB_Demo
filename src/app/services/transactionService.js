(function() {
  'use strict';
  angular.module('creditCardApp').service('transactionService', ['$http', '$q', function($http, $q) {
    const API_BASE = '/api';
    this.getMonthlyTransactions = function() {
      return $http.get(`${API_BASE}/transactions/monthly`).then(response => response.data).catch(err => {
        console.error('Error fetching monthly transactions:', err);
        return $q.reject(err);
      });
    };
    this.getTransactions = function() {
      return $http.get(`${API_BASE}/transactions`).then(response => response.data).catch(err => {
        console.error('Error fetching transactions:', err);
        return $q.reject(err);
      });
    };
  }]);
})();