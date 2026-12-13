(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('TransactionDataFactory', ['$http', '$q', function($http, $q) {
      var mockTransactions = [
        {transactionId: 'txn-001', cardId: 'card-001', amount: 1200, currency: 'USD', category: 'Food & Dining', merchant: 'Restaurant ABC', transactionDate: new Date('2024-01-15'), description: 'Dinner'},
        {transactionId: 'txn-002', cardId: 'card-001', amount: 800, currency: 'USD', category: 'Fuel', merchant: 'Gas Station XYZ', transactionDate: new Date('2024-01-18'), description: 'Fuel'},
        {transactionId: 'txn-003', cardId: 'card-002', amount: 2500, currency: 'USD', category: 'Shopping', merchant: 'Mall Store', transactionDate: new Date('2024-01-20'), description: 'Clothing'},
        {transactionId: 'txn-004', cardId: 'card-001', amount: 3500, currency: 'USD', category: 'Travel', merchant: 'Airline', transactionDate: new Date('2024-01-22'), description: 'Flight ticket'},
        {transactionId: 'txn-005', cardId: 'card-003', amount: 500, currency: 'USD', category: 'Entertainment', merchant: 'Cinema', transactionDate: new Date('2024-01-25'), description: 'Movie'},
        {transactionId: 'txn-006', cardId: 'card-002', amount: 150, currency: 'USD', category: 'Utilities', merchant: 'Electric Company', transactionDate: new Date('2024-02-01'), description: 'Electricity bill'},
        {transactionId: 'txn-007', cardId: 'card-001', amount: 600, currency: 'USD', category: 'Healthcare', merchant: 'Pharmacy', transactionDate: new Date('2024-02-05'), description: 'Medicines'},
        {transactionId: 'txn-008', cardId: 'card-003', amount: 1800, currency: 'USD', category: 'Education', merchant: 'Online Course', transactionDate: new Date('2024-02-10'), description: 'Course fee'},
        {transactionId: 'txn-009', cardId: 'card-002', amount: 300, currency: 'USD', category: 'Miscellaneous', merchant: 'General Store', transactionDate: new Date('2024-02-15'), description: 'Misc items'},
        {transactionId: 'txn-010', cardId: 'card-001', amount: 950, currency: 'USD', category: 'Food & Dining', merchant: 'Cafe', transactionDate: new Date('2024-02-20'), description: 'Breakfast'},
        {transactionId: 'txn-011', cardId: 'card-003', amount: 700, currency: 'USD', category: 'Fuel', merchant: 'Gas Station ABC', transactionDate: new Date('2024-03-01'), description: 'Fuel'},
        {transactionId: 'txn-012', cardId: 'card-002', amount: 2200, currency: 'USD', category: 'Shopping', merchant: 'Electronics Store', transactionDate: new Date('2024-03-05'), description: 'Gadget'},
        {transactionId: 'txn-013', cardId: 'card-001', amount: 4000, currency: 'USD', category: 'Travel', merchant: 'Hotel', transactionDate: new Date('2024-03-10'), description: 'Hotel stay'},
        {transactionId: 'txn-014', cardId: 'card-003', amount: 400, currency: 'USD', category: 'Entertainment', merchant: 'Concert', transactionDate: new Date('2024-03-15'), description: 'Concert ticket'}
      ];
      return {
        fetchTransactions: function(dateRange) {
          var deferred = $q.defer();
          setTimeout(function() {
            var filtered = mockTransactions;
            if (dateRange && dateRange.startDate && dateRange.endDate) {
              filtered = mockTransactions.filter(function(txn) {
                return txn.transactionDate >= dateRange.startDate && txn.transactionDate <= dateRange.endDate;
              });
            }
            deferred.resolve(angular.copy(filtered));
          }, 700);
          return deferred.promise;
        }
      };
    }]);
})();