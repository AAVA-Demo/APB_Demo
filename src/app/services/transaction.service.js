(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('TransactionService', ['$http', '$q', TransactionService]);
  function TransactionService($http, $q) {
    var service = {
      getMonthlyTransactions: getMonthlyTransactions,
      getTransactionsByPeriod: getTransactionsByPeriod
    };
    return service;
    function getMonthlyTransactions() {
      var currentMonth = new Date().toISOString().slice(0, 7);
      return $http.get('/api/transactions', { params: { month: currentMonth } })
        .then(function(response) {
          return response.data;
        })
        .catch(function(error) {
          console.error('Error fetching transactions:', error);
          return $q.reject(error);
        });
    }
    function getTransactionsByPeriod(months) {
      return $http.get('/api/transactions', { params: { period: months + 'months' } })
        .then(function(response) {
          return response.data;
        })
        .catch(function(error) {
          console.error('Error fetching transactions:', error);
          return $q.reject(error);
        });
    }
  }
})();