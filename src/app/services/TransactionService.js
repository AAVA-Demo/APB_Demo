(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('TransactionService', ['$http', '$q', TransactionService]);
  function TransactionService($http, $q) {
    var service = this;
    service.getCurrentMonthTransactions = function() {
      var currentMonth = new Date().toISOString().slice(0, 7);
      return $http.get('/api/transactions', {
        params: { month: currentMonth }
      })
        .then(function(response) {
          return response.data;
        })
        .catch(function(error) {
          console.error('Error fetching transactions:', error);
          return $q.reject(error);
        });
    };
    service.getTransactions = function(startDate, endDate, category) {
      var params = {};
      if (startDate) params.startDate = startDate;
      if (endDate) params.endDate = endDate;
      if (category) params.category = category;
      return $http.get('/api/transactions', { params: params })
        .then(function(response) {
          return response.data;
        })
        .catch(function(error) {
          console.error('Error fetching transactions:', error);
          return $q.reject(error);
        });
    };
  }
})();