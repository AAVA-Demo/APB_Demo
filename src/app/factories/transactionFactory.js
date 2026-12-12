(function() {
  'use strict';
  angular.module('creditCardApp').factory('transactionFactory', ['$http', function($http) {
    const factory = {};
    factory.fetchMonthlyTransactions = function() {
      const now = new Date();
      const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1).toISOString();
      return $http.get('/api/transactions/monthly', {
        params: { startDate: startOfMonth }
      }).then(function(response) {
        return response.data;
      }).catch(function(error) {
        console.error('Failed to fetch monthly transactions:', error);
        return [];
      });
    };
    factory.fetchTransactions = function(months) {
      return $http.get('/api/transactions', {
        params: { months: months }
      }).then(function(response) {
        return response.data;
      }).catch(function(error) {
        console.error('Failed to fetch transactions:', error);
        return [];
      });
    };
    return factory;
  }]);
})();