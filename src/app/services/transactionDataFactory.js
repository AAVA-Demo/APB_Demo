(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('transactionDataFactory', ['$q', function($q) {
      var categories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
      var mockTransactions = [];
      var baseDate = new Date();
      for (var i = 0; i < 100; i++) {
        var monthOffset = Math.floor(i / 10);
        var txDate = new Date(baseDate.getFullYear(), baseDate.getMonth() - monthOffset, Math.floor(Math.random() * 28) + 1);
        mockTransactions.push({
          transactionId: 'tx-' + (1000 + i),
          cardId: 'card-00' + (Math.floor(Math.random() * 3) + 1),
          amount: Math.floor(Math.random() * 500) + 20,
          category: categories[Math.floor(Math.random() * categories.length)],
          merchantName: 'Merchant ' + i,
          transactionDate: txDate,
          description: 'Transaction ' + i
        });
      }
      return {
        fetchTransactions: function(userId, dateRange) {
          return $q.resolve(angular.copy(mockTransactions));
        }
      };
    }]);
})();