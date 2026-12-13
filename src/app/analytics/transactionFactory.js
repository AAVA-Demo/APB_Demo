(function() {
  'use strict';
  angular.module('analyticsModule').factory('TransactionFactory', ['$http', '$q', 'AuthService', function($http, $q, AuthService) {
    var cache = {};
    return {
      fetchTransactions: function(startDate, endDate) {
        var startStr = startDate.toISOString().split('T')[0];
        var endStr = endDate.toISOString().split('T')[0];
        var cacheKey = startStr + '_' + endStr;
        if (cache[cacheKey]) {
          return $q.resolve(cache[cacheKey]);
        }
        return $http({
          method: 'GET',
          url: '/api/transactions?from=' + startStr + '&to=' + endStr,
          headers: AuthService.getAuthHeaders()
        }).then(function(response) {
          cache[cacheKey] = response.data;
          return response.data;
        }).catch(function(error) {
          if (error.status === -1 || error.status === 404) {
            var mockTransactions = generateMockTransactions(startDate, endDate);
            cache[cacheKey] = mockTransactions;
            return mockTransactions;
          }
          return $q.reject(error);
        });
      }
    };
    function generateMockTransactions(startDate, endDate) {
      var transactions = [];
      var categories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
      var merchants = ['Restaurant A', 'Gas Station B', 'Store C', 'Airline D', 'Cinema E', 'Electric Co', 'Hospital F', 'School G', 'Other H'];
      var currentDate = new Date(startDate);
      var txId = 1;
      while (currentDate <= endDate) {
        var numTx = Math.floor(Math.random() * 5) + 3;
        for (var i = 0; i < numTx; i++) {
          var catIndex = Math.floor(Math.random() * categories.length);
          transactions.push({
            transactionId: 'TX' + (txId++),
            cardId: 'C00' + (Math.floor(Math.random() * 3) + 1),
            amount: Math.floor(Math.random() * 5000) + 100,
            category: categories[catIndex],
            merchant: merchants[catIndex],
            transactionDate: currentDate.toISOString().split('T')[0],
            description: 'Transaction at ' + merchants[catIndex]
          });
        }
        currentDate.setDate(currentDate.getDate() + 1);
      }
      return transactions;
    }
  }]);
})();