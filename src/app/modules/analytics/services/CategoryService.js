(function() {
  'use strict';
  angular.module('spendingAnalytics')
    .service('CategoryService', ['$http', '$q', 'API_ENDPOINTS', function($http, $q, API_ENDPOINTS) {
      var self = this;
      self.getTransactions = function(dateRange) {
        var params = {};
        if (dateRange && dateRange.from) {
          params.from = dateRange.from.toISOString();
        }
        if (dateRange && dateRange.to) {
          params.to = dateRange.to.toISOString();
        }
        return $http.get(API_ENDPOINTS.transactions, {params: params})
          .then(function(response) {
            if (response.data && Array.isArray(response.data)) {
              return response.data;
            } else {
              return self.getMockTransactions();
            }
          })
          .catch(function(error) {
            console.warn('API call failed, returning mock data:', error);
            return self.getMockTransactions();
          });
      };
      self.getMockTransactions = function() {
        var categories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
        var transactions = [];
        var months = 6;
        for (var m = 0; m < months; m++) {
          var date = new Date();
          date.setMonth(date.getMonth() - m);
          for (var i = 0; i < 20; i++) {
            var txDate = new Date(date);
            txDate.setDate(Math.floor(Math.random() * 28) + 1);
            transactions.push({
              transactionId: 'tx' + m + '_' + i,
              cardId: 'card00' + (Math.floor(Math.random() * 3) + 1),
              amount: Math.floor(Math.random() * 5000) + 100,
              category: categories[Math.floor(Math.random() * categories.length)],
              description: 'Transaction ' + i,
              transactionDate: txDate,
              merchantName: 'Merchant ' + i
            });
          }
        }
        return transactions;
      };
    }]);
  CategoryService.$inject = ['$http', '$q', 'API_ENDPOINTS'];
})();