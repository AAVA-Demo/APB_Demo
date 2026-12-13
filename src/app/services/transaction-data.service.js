(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('transactionDataService', ['$http', '$q', 'API_CONFIG', function($http, $q, API_CONFIG) {
      this.fetchTransactions = function(userId, dateRange) {
        var url = API_CONFIG.baseUrl + API_CONFIG.endpoints.transactions.replace(':userId', userId);
        var params = {
          start: dateRange.startDate.toISOString(),
          end: dateRange.endDate.toISOString()
        };
        return $http.get(url, {params: params}).then(function(response) {
          return response.data;
        }).catch(function(error) {
          return generateMockTransactions(userId, dateRange);
        });
      };
      function generateMockTransactions(userId, dateRange) {
        var categories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
        var transactions = [];
        var months = 12;
        for (var i = 0; i < months; i++) {
          var monthDate = new Date();
          monthDate.setMonth(monthDate.getMonth() - i);
          for (var j = 0; j < 15; j++) {
            transactions.push({
              transactionId: 't' + i + j,
              cardId: 'c' + (Math.floor(Math.random() * 3) + 1),
              amount: Math.floor(Math.random() * 5000) + 100,
              transactionDate: new Date(monthDate.getFullYear(), monthDate.getMonth(), Math.floor(Math.random() * 28) + 1),
              category: categories[Math.floor(Math.random() * categories.length)],
              merchantName: 'Merchant ' + j,
              description: 'Transaction ' + j,
              transactionType: 'Debit'
            });
          }
        }
        return transactions;
      }
    }]);
})();