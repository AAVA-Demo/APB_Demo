(function() {
  'use strict';
  angular.module('analyticsModule')
    .service('transactionDataService', ['$http', '$q', 'authService', function($http, $q, authService) {
      var self = this;
      var API_BASE = '/api';
      
      self.fetchTransactions = function(dateRange) {
        var deferred = $q.defer();
        var token = authService.getUserToken();
        var params = {
          startDate: dateRange.start.toISOString().split('T')[0],
          endDate: dateRange.end.toISOString().split('T')[0]
        };
        
        $http({
          method: 'GET',
          url: API_BASE + '/transactions',
          params: params,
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
        var categories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
        var merchants = ['Restaurant', 'Gas Station', 'Supermarket', 'Online Store', 'Cinema', 'Electric Bill', 'Pharmacy', 'School', 'Other'];
        var transactions = [];
        
        for (var i = 0; i < 100; i++) {
          var date = new Date();
          date.setDate(date.getDate() - Math.floor(Math.random() * 365));
          var catIndex = Math.floor(Math.random() * categories.length);
          transactions.push({
            transactionId: 'txn' + i,
            cardId: 'c' + (Math.floor(Math.random() * 3) + 1),
            amount: Math.floor(Math.random() * 10000) + 100,
            merchant: merchants[catIndex],
            category: categories[catIndex],
            transactionDate: date,
            description: 'Transaction at ' + merchants[catIndex]
          });
        }
        return transactions;
      };
    }]);
})();