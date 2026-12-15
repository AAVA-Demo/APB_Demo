(function() {
  'use strict';
  angular.module('creditCardApp').factory('TransactionFactory', ['$http', '$q', function($http, $q) {
    var mockTransactions = [
      { id: 't1', cardId: 'c1', amount: 45.50, category: 'Food & Dining', date: new Date('2024-01-15'), description: 'Restaurant', merchantName: 'The Grill House' },
      { id: 't2', cardId: 'c1', amount: 80.00, category: 'Fuel', date: new Date('2024-01-14'), description: 'Gas Station', merchantName: 'Shell' },
      { id: 't3', cardId: 'c1', amount: 150.00, category: 'Shopping', date: new Date('2024-01-13'), description: 'Clothing', merchantName: 'Macys' },
      { id: 't4', cardId: 'c2', amount: 200.00, category: 'Travel', date: new Date('2024-01-18'), description: 'Flight Booking', merchantName: 'Delta Airlines' },
      { id: 't5', cardId: 'c2', amount: 50.00, category: 'Entertainment', date: new Date('2024-01-17'), description: 'Movie Tickets', merchantName: 'AMC Theatres' },
      { id: 't6', cardId: 'c3', amount: 120.00, category: 'Utilities', date: new Date('2024-01-20'), description: 'Electric Bill', merchantName: 'Power Company' },
      { id: 't7', cardId: 'c3', amount: 300.00, category: 'Healthcare', date: new Date('2024-01-19'), description: 'Medical Checkup', merchantName: 'City Hospital' },
      { id: 't8', cardId: 'c1', amount: 500.00, category: 'Education', date: new Date('2024-01-12'), description: 'Course Fee', merchantName: 'Online Academy' },
      { id: 't9', cardId: 'c2', amount: 75.00, category: 'Miscellaneous', date: new Date('2024-01-16'), description: 'Subscription', merchantName: 'Netflix' },
      { id: 't10', cardId: 'c3', amount: 90.00, category: 'Food & Dining', date: new Date('2024-01-21'), description: 'Grocery', merchantName: 'Whole Foods' }
    ];
    return {
      fetchTransactions: function(userId) {
        return $q.resolve(angular.copy(mockTransactions));
      },
      fetchTransactionsByCard: function(cardId) {
        var filtered = mockTransactions.filter(function(t) { return t.cardId === cardId; });
        return $q.resolve(angular.copy(filtered));
      }
    };
  }]);
})();