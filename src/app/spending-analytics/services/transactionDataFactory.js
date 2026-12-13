(function() {
  'use strict';
  angular.module('spendingAnalyticsModule')
    .factory('transactionDataFactory', ['$http', '$q', function($http, $q) {
      var API_BASE = 'https://api.creditcard.demo';

      function generateMockTransactions() {
        var transactions = [];
        var categories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
        var merchants = ['Amazon', 'Swiggy', 'Indian Oil', 'Big Bazaar', 'MakeMyTrip', 'BookMyShow', 'Electricity Board', 'Apollo Pharmacy', 'Coursera'];
        var cards = ['card001', 'card002', 'card003'];
        for (var i = 0; i < 100; i++) {
          transactions.push({
            transactionId: 'txn' + (i + 1).toString().padStart(6, '0'),
            cardId: cards[i % 3],
            merchantName: merchants[i % merchants.length],
            amount: Math.floor(Math.random() * 5000) + 100,
            date: new Date(Date.now() - Math.floor(Math.random() * 180) * 86400000),
            category: categories[i % categories.length]
          });
        }
        return transactions;
      }

      return {
        fetchTransactions: function() {
          return $http.get(API_BASE + '/api/transactions')
            .then(function(response) {
              return response.data;
            })
            .catch(function() {
              return generateMockTransactions();
            });
        }
      };
    }]);
})();