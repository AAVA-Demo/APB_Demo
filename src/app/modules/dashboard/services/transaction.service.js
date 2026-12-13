(function() {
  'use strict';
  angular.module('dashboardModule').service('TransactionService', ['$http', '$q', function($http, $q) {
    this.getMonthlySpend = (userId) => {
      return $http.get('/api/transactions/monthly-spend', { params: { userId } })
        .then(res => res.data.currentMonthSpend)
        .catch(err => $q.reject(err));
    };
    this.getOutstandingAmount = (userId) => {
      return $http.get('/api/transactions/outstanding', { params: { userId } })
        .then(res => res.data.totalOutstanding)
        .catch(err => $q.reject(err));
    };
  }]);
})();