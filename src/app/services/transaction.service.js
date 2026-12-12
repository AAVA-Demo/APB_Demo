(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('TransactionService', ['$http', '$q', 'AuthService', function($http, $q, AuthService) {
      this.getTransactions = function(filters) {
        var mockTransactions = [];
        var categories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
        for (var i = 0; i < 50; i++) {
          mockTransactions.push({
            transactionId: 'txn_' + (1000 + i),
            cardId: 'card_00' + ((i % 5) + 1),
            amount: Math.random() * 500 + 10,
            category: categories[i % categories.length],
            date: new Date(2024, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1),
            merchant: 'Merchant ' + i,
            description: 'Transaction ' + i
          });
        }
        return $q.resolve(mockTransactions);
      };
    }]);
})();