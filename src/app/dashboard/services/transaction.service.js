(function() {
  'use strict';
  angular.module('dashboardModule')
    .service('transactionService', ['$http', '$q', 'authService', function($http, $q, authService) {
      var self = this;
      var API_BASE = '/api';
      
      self.fetchMonthlyTransactions = function() {
        var deferred = $q.defer();
        var token = authService.getUserToken();
        var currentMonth = new Date().toISOString().substring(0, 7);
        
        $http({
          method: 'GET',
          url: API_BASE + '/transactions',
          params: {month: currentMonth},
          headers: {'Authorization': 'Bearer ' + token}
        })
        .then(function(response) {
          deferred.resolve(response.data || self.getMockTransactions());
        })
        .catch(function(error) {
          deferred.resolve(self.getMockTransactions());
        });
        
        return deferred.promise;
      };
      
      self.getMockTransactions = function() {
        return [
          {transactionId: 't1', amount: 2500, merchant: 'Grocery Store', category: 'Food & Dining', transactionDate: new Date()},
          {transactionId: 't2', amount: 5000, merchant: 'Gas Station', category: 'Fuel', transactionDate: new Date()},
          {transactionId: 't3', amount: 15000, merchant: 'Electronics Store', category: 'Shopping', transactionDate: new Date()},
          {transactionId: 't4', amount: 8000, merchant: 'Restaurant', category: 'Food & Dining', transactionDate: new Date()}
        ];
      };
    }]);
})();