(function() {
  'use strict';
  angular.module('analyticsModule').service('TransactionDataService', ['$http', '$q', 'Transaction', function($http, $q, Transaction) {
    var self = this;
    var mockTransactions = [
      { id: 't1', cardId: 'card1', amount: 1200, category: 'Food & Dining', merchant: 'Restaurant A', date: '2024-12-15', description: 'Dinner' },
      { id: 't2', cardId: 'card1', amount: 800, category: 'Fuel', merchant: 'Gas Station', date: '2024-12-10', description: 'Fuel' },
      { id: 't3', cardId: 'card2', amount: 2500, category: 'Shopping', merchant: 'Mall', date: '2024-12-08', description: 'Clothes' },
      { id: 't4', cardId: 'card1', amount: 450, category: 'Entertainment', merchant: 'Cinema', date: '2024-12-05', description: 'Movie' },
      { id: 't5', cardId: 'card3', amount: 3500, category: 'Travel', merchant: 'Airline', date: '2024-11-28', description: 'Flight' },
      { id: 't6', cardId: 'card2', amount: 600, category: 'Utilities', merchant: 'Electric Co', date: '2024-11-20', description: 'Bill' },
      { id: 't7', cardId: 'card1', amount: 950, category: 'Food & Dining', merchant: 'Restaurant B', date: '2024-11-15', description: 'Lunch' },
      { id: 't8', cardId: 'card3', amount: 1200, category: 'Healthcare', merchant: 'Hospital', date: '2024-10-25', description: 'Checkup' },
      { id: 't9', cardId: 'card2', amount: 2200, category: 'Education', merchant: 'University', date: '2024-10-10', description: 'Fees' },
      { id: 't10', cardId: 'card1', amount: 350, category: 'Miscellaneous', merchant: 'Store', date: '2024-10-05', description: 'Items' },
      { id: 't11', cardId: 'card2', amount: 1800, category: 'Food & Dining', merchant: 'Restaurant C', date: '2024-09-20', description: 'Party' },
      { id: 't12', cardId: 'card3', amount: 700, category: 'Fuel', merchant: 'Gas Station', date: '2024-09-15', description: 'Fuel' },
      { id: 't13', cardId: 'card1', amount: 4500, category: 'Shopping', merchant: 'Electronics', date: '2024-08-25', description: 'Laptop' },
      { id: 't14', cardId: 'card2', amount: 1500, category: 'Travel', merchant: 'Hotel', date: '2024-08-10', description: 'Stay' },
      { id: 't15', cardId: 'card3', amount: 300, category: 'Entertainment', merchant: 'Concert', date: '2024-07-20', description: 'Tickets' }
    ];
    self.getTransactions = function(userId, timeRange) {
      var deferred = $q.defer();
      setTimeout(function() {
        var monthsMap = { '3months': 3, '6months': 6, '12months': 12 };
        var months = monthsMap[timeRange] || 6;
        var cutoffDate = new Date();
        cutoffDate.setMonth(cutoffDate.getMonth() - months);
        var filtered = mockTransactions.filter(function(t) {
          return new Date(t.date) >= cutoffDate;
        }).map(function(t) { return new Transaction(t); });
        deferred.resolve(filtered);
      }, 400);
      return deferred.promise;
    };
  }]);
})();