(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('TransactionService', ['$http', '$q', '$cacheFactory', function($http, $q, $cacheFactory) {
      var self = this;
      var cache = $cacheFactory('transactionCache');
      var mockTransactions = [
        { transactionId: 't1', cardId: 'card1', amount: 150, category: 'Food & Dining', merchant: 'Restaurant A', date: new Date('2024-01-15'), description: 'Dinner' },
        { transactionId: 't2', cardId: 'card1', amount: 80, category: 'Fuel', merchant: 'Gas Station', date: new Date('2024-01-18'), description: 'Fuel' },
        { transactionId: 't3', cardId: 'card1', amount: 300, category: 'Shopping', merchant: 'Store B', date: new Date('2024-01-20'), description: 'Clothing' },
        { transactionId: 't4', cardId: 'card2', amount: 500, category: 'Travel', merchant: 'Airline C', date: new Date('2024-01-22'), description: 'Flight' },
        { transactionId: 't5', cardId: 'card2', amount: 120, category: 'Entertainment', merchant: 'Cinema', date: new Date('2024-01-25'), description: 'Movie' },
        { transactionId: 't6', cardId: 'card3', amount: 200, category: 'Utilities', merchant: 'Electric Co', date: new Date('2024-01-28'), description: 'Bill' },
        { transactionId: 't7', cardId: 'card1', amount: 90, category: 'Healthcare', merchant: 'Pharmacy', date: new Date('2024-02-02'), description: 'Medicine' },
        { transactionId: 't8', cardId: 'card2', amount: 180, category: 'Education', merchant: 'Bookstore', date: new Date('2024-02-05'), description: 'Books' },
        { transactionId: 't9', cardId: 'card3', amount: 50, category: 'Miscellaneous', merchant: 'Misc Shop', date: new Date('2024-02-08'), description: 'Other' },
        { transactionId: 't10', cardId: 'card1', amount: 220, category: 'Food & Dining', merchant: 'Restaurant B', date: new Date('2024-02-10'), description: 'Lunch' }
      ];
      self.fetchTransactions = function(userId) {
        var cacheKey = 'txn_' + userId;
        var cached = cache.get(cacheKey);
        if (cached) return $q.resolve(cached);
        return $q.resolve(mockTransactions).then(function(txns) {
          cache.put(cacheKey, txns);
          return txns;
        });
      };
    }]);
})();