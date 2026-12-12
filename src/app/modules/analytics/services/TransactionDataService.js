(function() {
  'use strict';
  angular.module('spendingAnalytics')
    .service('TransactionDataService', ['$q', 'ApiGatewayService', function($q, ApiGatewayService) {
      this.fetchTransactions = function(startDate, endDate) {
        var start = formatDate(startDate);
        var end = formatDate(endDate);
        return ApiGatewayService.get('/api/transactions?start=' + start + '&end=' + end).catch(function() {
          return generateMockTransactions(startDate, endDate);
        });
      };
      function formatDate(date) {
        var d = new Date(date);
        return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
      }
      function pad(n) {
        return n < 10 ? '0' + n : n;
      }
      function generateMockTransactions(startDate, endDate) {
        var transactions = [];
        var categories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
        var merchants = {
          'Food & Dining': ['Restaurant ABC', 'Cafe XYZ', 'Pizza Place'],
          'Fuel': ['Gas Station A', 'Fuel Stop B'],
          'Shopping': ['Mall Store', 'Online Shop', 'Supermarket'],
          'Travel': ['Airline', 'Hotel', 'Car Rental'],
          'Entertainment': ['Cinema', 'Concert Hall', 'Streaming Service'],
          'Utilities': ['Electric Company', 'Water Utility', 'Internet Provider'],
          'Healthcare': ['Pharmacy', 'Clinic', 'Hospital'],
          'Education': ['Bookstore', 'Online Course', 'University'],
          'Miscellaneous': ['Misc Store A', 'Misc Store B']
        };
        var current = new Date(startDate);
        var end = new Date(endDate);
        var txnId = 1;
        while (current <= end) {
          var numTxns = Math.floor(Math.random() * 5) + 1;
          for (var i = 0; i < numTxns; i++) {
            var category = categories[Math.floor(Math.random() * categories.length)];
            var merchantList = merchants[category];
            var merchant = merchantList[Math.floor(Math.random() * merchantList.length)];
            transactions.push({
              transactionId: 'TXN' + txnId++,
              cardId: 'C00' + (Math.floor(Math.random() * 3) + 1),
              amount: Math.random() * 500 + 10,
              merchantName: merchant,
              category: category,
              transactionDate: new Date(current),
              description: 'Purchase at ' + merchant
            });
          }
          current.setDate(current.getDate() + Math.floor(Math.random() * 7) + 1);
        }
        return transactions;
      }
    }]);
})();