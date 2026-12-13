(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('TransactionService', ['$http', '$q', function($http, $q) {
      var mockTransactions = [
        { transactionId: 't1', cardId: 'card1', amount: 150, date: new Date('2024-01-15'), merchant: 'Restaurant ABC', category: 'Food & Dining', description: 'Dinner' },
        { transactionId: 't2', cardId: 'card1', amount: 80, date: new Date('2024-01-16'), merchant: 'Gas Station', category: 'Fuel', description: 'Fuel' },
        { transactionId: 't3', cardId: 'card2', amount: 500, date: new Date('2024-01-17'), merchant: 'Shopping Mall', category: 'Shopping', description: 'Clothes' },
        { transactionId: 't4', cardId: 'card2', amount: 1200, date: new Date('2024-01-18'), merchant: 'Airline', category: 'Travel', description: 'Flight ticket' },
        { transactionId: 't5', cardId: 'card3', amount: 200, date: new Date('2024-01-19'), merchant: 'Movie Theater', category: 'Entertainment', description: 'Movie tickets' },
        { transactionId: 't6', cardId: 'card3', amount: 150, date: new Date('2024-01-20'), merchant: 'Electric Company', category: 'Utilities', description: 'Electricity bill' },
        { transactionId: 't7', cardId: 'card4', amount: 300, date: new Date('2024-01-21'), merchant: 'Hospital', category: 'Healthcare', description: 'Medical checkup' },
        { transactionId: 't8', cardId: 'card4', amount: 400, date: new Date('2024-01-22'), merchant: 'University', category: 'Education', description: 'Course fee' },
        { transactionId: 't9', cardId: 'card5', amount: 100, date: new Date('2024-01-23'), merchant: 'Misc Store', category: 'Miscellaneous', description: 'General items' },
        { transactionId: 't10', cardId: 'card1', amount: 250, date: new Date('2024-02-01'), merchant: 'Restaurant XYZ', category: 'Food & Dining', description: 'Lunch' },
        { transactionId: 't11', cardId: 'card2', amount: 90, date: new Date('2024-02-02'), merchant: 'Gas Station', category: 'Fuel', description: 'Fuel' },
        { transactionId: 't12', cardId: 'card3', amount: 600, date: new Date('2024-02-03'), merchant: 'Electronics Store', category: 'Shopping', description: 'Laptop' }
      ];
      this.getCardSpend = function(cardId) {
        var total = mockTransactions
          .filter(function(t) { return t.cardId === cardId; })
          .reduce(function(sum, t) { return sum + t.amount; }, 0);
        return $q.resolve({ monthlySpend: total });
      };
      this.getTransactions = function(userId) {
        return $q.resolve(angular.copy(mockTransactions));
      };
      this.getCardTransactions = function(cardId) {
        var filtered = mockTransactions.filter(function(t) {
          return t.cardId === cardId;
        });
        return $q.resolve(angular.copy(filtered));
      };
    }]);
})();