(function() {
  'use strict';
  angular.module('creditCardApp').service('TransactionService', ['$http', '$q', function($http, $q) {
    var self = this;
    self.getAllTransactions = function() {
      return $http.get('/api/transactions').then(function(response) {
        return response.data;
      }).catch(function() {
        return self.getMockTransactions();
      });
    };
    self.getTransactionsByCard = function(cardId) {
      return $http.get('/api/transactions?cardId=' + cardId).then(function(response) {
        return response.data;
      }).catch(function() {
        return self.getMockTransactions().filter(function(t) { return t.cardId === cardId; });
      });
    };
    self.getMockTransactions = function() {
      return [
        { transactionId: 'T001', cardId: 'C001', amount: 125.50, date: new Date('2024-01-15'), merchant: 'Restaurant ABC', category: 'Food & Dining', description: 'Dinner' },
        { transactionId: 'T002', cardId: 'C001', amount: 60.00, date: new Date('2024-01-16'), merchant: 'Shell Gas Station', category: 'Fuel', description: 'Fuel' },
        { transactionId: 'T003', cardId: 'C002', amount: 450.00, date: new Date('2024-01-17'), merchant: 'Amazon', category: 'Shopping', description: 'Electronics' },
        { transactionId: 'T004', cardId: 'C001', amount: 89.99, date: new Date('2024-01-18'), merchant: 'Netflix', category: 'Entertainment', description: 'Subscription' },
        { transactionId: 'T005', cardId: 'C003', amount: 1200.00, date: new Date('2024-01-19'), merchant: 'Airline Booking', category: 'Travel', description: 'Flight tickets' },
        { transactionId: 'T006', cardId: 'C002', amount: 75.30, date: new Date('2024-01-20'), merchant: 'Electric Company', category: 'Utilities', description: 'Bill payment' },
        { transactionId: 'T007', cardId: 'C001', amount: 320.00, date: new Date('2024-01-21'), merchant: 'Medical Clinic', category: 'Healthcare', description: 'Checkup' },
        { transactionId: 'T008', cardId: 'C003', amount: 500.00, date: new Date('2024-01-22'), merchant: 'University', category: 'Education', description: 'Course fee' }
      ];
    };
  }]);
})();