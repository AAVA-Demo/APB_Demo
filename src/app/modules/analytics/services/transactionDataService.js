(function() {
  'use strict';
  angular.module('analytics')
    .factory('transactionDataService', ['$http', '$q', 'API_CONFIG', function($http, $q, API_CONFIG) {
      var service = {
        fetchTransactions: fetchTransactions
      };
      return service;

      function fetchTransactions(dateRange) {
        var params = {};
        if (dateRange) {
          params.from = dateRange.from;
          params.to = dateRange.to;
        }
        return $http.get(API_CONFIG.baseUrl + API_CONFIG.endpoints.transactions, { params: params })
          .then(function(response) {
            return response.data || generateMockTransactions();
          })
          .catch(function(error) {
            console.error('Error fetching transactions:', error);
            return generateMockTransactions();
          });
      }

      function generateMockTransactions() {
        var categories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
        var transactions = [];
        var months = ['2024-01', '2024-02', '2024-03', '2024-04', '2024-05', '2024-06'];
        var cardIds = ['CC001', 'CC002', 'CC003'];

        for (var i = 0; i < 100; i++) {
          var month = months[Math.floor(Math.random() * months.length)];
          var day = Math.floor(Math.random() * 28) + 1;
          transactions.push({
            transactionId: 'TXN' + (1000 + i),
            cardId: cardIds[Math.floor(Math.random() * cardIds.length)],
            amount: Math.floor(Math.random() * 500) + 10,
            category: categories[Math.floor(Math.random() * categories.length)],
            merchantName: 'Merchant ' + i,
            transactionDate: new Date(month + '-' + (day < 10 ? '0' + day : day)),
            description: 'Transaction ' + i
          });
        }
        return transactions;
      }
    }]);
})();