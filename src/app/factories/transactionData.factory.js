(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('TransactionDataFactory', ['$http', '$q', function($http, $q) {
      return {
        fetchTransactions: function(timeFilter) {
          var url = '/api/transactions?period=' + (timeFilter || '12months');
          return $http.get(url).then(function(response) {
            return response.data;
          }).catch(function() {
            return generateMockTransactions();
          });
        }
      };
      function generateMockTransactions() {
        var categories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
        var transactions = [];
        var cards = ['C001', 'C002', 'C003'];
        for (var i = 0; i < 12; i++) {
          var date = new Date();
          date.setMonth(date.getMonth() - i);
          for (var j = 0; j < 20; j++) {
            transactions.push({
              transactionId: 'T' + (i * 20 + j),
              cardId: cards[Math.floor(Math.random() * cards.length)],
              cardNumber: '**** **** **** ' + String(Math.floor(1000 + Math.random() * 9000)),
              amount: Math.floor(Math.random() * 5000) + 100,
              category: categories[Math.floor(Math.random() * categories.length)],
              date: date.toISOString(),
              merchant: 'Merchant ' + j
            });
          }
        }
        return transactions;
      }
    }]);
})();