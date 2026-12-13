(function() {
  'use strict';
  angular.module('analyticsModule')
    .service('TransactionDataService', ['$http', '$q', 'API_CONFIG', function($http, $q, API_CONFIG) {
      var self = this;
      self.getTransactions = function(dateRange) {
        var startDate = dateRange.startDate.toISOString().split('T')[0];
        var endDate = dateRange.endDate.toISOString().split('T')[0];
        return $http.get(API_CONFIG.baseUrl + API_CONFIG.endpoints.transactions + '?startDate=' + startDate + '&endDate=' + endDate)
          .then(function(response) {
            return response.data || mockTransactions();
          })
          .catch(function() {
            return mockTransactions();
          });
      };
      function mockTransactions() {
        var transactions = [];
        var categories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
        var merchants = ['Restaurant', 'Gas Station', 'Online Store', 'Flight Ticket', 'Concert', 'Electric Bill', 'Hospital', 'University', 'Other'];
        for (var i = 0; i < 12; i++) {
          var month = new Date();
          month.setMonth(month.getMonth() - i);
          for (var j = 0; j < 20; j++) {
            var categoryIndex = Math.floor(Math.random() * categories.length);
            transactions.push({
              transactionId: 't' + i + '-' + j,
              cardId: 'c' + (Math.floor(Math.random() * 5) + 1),
              amount: Math.floor(Math.random() * 500) + 50,
              date: new Date(month.getFullYear(), month.getMonth(), Math.floor(Math.random() * 28) + 1),
              category: categories[categoryIndex],
              merchantName: merchants[categoryIndex],
              description: merchants[categoryIndex] + ' Purchase'
            });
          }
        }
        return transactions;
      }
    }]);
})();