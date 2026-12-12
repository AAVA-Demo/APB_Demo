(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('TransactionDataService', ['$q', function($q) {
      var self = this;
      var mockTransactions = [
        { transactionId: 'txn001', cardId: 'card001', merchantName: 'Restaurant ABC', category: 'Food & Dining', amount: 45.50, transactionDate: new Date('2024-01-15'), description: 'Dinner', mcc: '5812' },
        { transactionId: 'txn002', cardId: 'card001', merchantName: 'Gas Station', category: 'Fuel', amount: 60.00, transactionDate: new Date('2024-01-16'), description: 'Fuel', mcc: '5541' },
        { transactionId: 'txn003', cardId: 'card002', merchantName: 'Online Store', category: 'Shopping', amount: 120.00, transactionDate: new Date('2024-01-17'), description: 'Electronics', mcc: '5732' },
        { transactionId: 'txn004', cardId: 'card001', merchantName: 'Coffee Shop', category: 'Food & Dining', amount: 8.50, transactionDate: new Date('2024-01-18'), description: 'Coffee', mcc: '5814' },
        { transactionId: 'txn005', cardId: 'card003', merchantName: 'Airline', category: 'Travel', amount: 450.00, transactionDate: new Date('2024-01-20'), description: 'Flight', mcc: '4511' },
        { transactionId: 'txn006', cardId: 'card002', merchantName: 'Cinema', category: 'Entertainment', amount: 35.00, transactionDate: new Date('2024-01-22'), description: 'Movie tickets', mcc: '7832' },
        { transactionId: 'txn007', cardId: 'card001', merchantName: 'Utility Company', category: 'Utilities', amount: 85.00, transactionDate: new Date('2024-01-25'), description: 'Electric bill', mcc: '4900' },
        { transactionId: 'txn008', cardId: 'card003', merchantName: 'Pharmacy', category: 'Healthcare', amount: 42.00, transactionDate: new Date('2024-01-28'), description: 'Medication', mcc: '5912' },
        { transactionId: 'txn009', cardId: 'card002', merchantName: 'Bookstore', category: 'Education', amount: 65.00, transactionDate: new Date('2024-02-01'), description: 'Books', mcc: '5942' },
        { transactionId: 'txn010', cardId: 'card001', merchantName: 'Grocery Store', category: 'Shopping', amount: 150.00, transactionDate: new Date('2024-02-03'), description: 'Groceries', mcc: '5411' },
        { transactionId: 'txn011', cardId: 'card003', merchantName: 'Restaurant XYZ', category: 'Food & Dining', amount: 95.00, transactionDate: new Date('2024-02-05'), description: 'Lunch', mcc: '5812' },
        { transactionId: 'txn012', cardId: 'card002', merchantName: 'Gas Station', category: 'Fuel', amount: 55.00, transactionDate: new Date('2024-02-07'), description: 'Fuel', mcc: '5541' },
        { transactionId: 'txn013', cardId: 'card001', merchantName: 'Misc Store', category: 'Miscellaneous', amount: 25.00, transactionDate: new Date('2024-02-10'), description: 'Various items', mcc: '5999' }
      ];
      self.getTransactions = function(userId, dateRange) {
        var deferred = $q.defer();
        setTimeout(function() {
          var filtered = mockTransactions;
          if (dateRange && dateRange.startDate && dateRange.endDate) {
            filtered = mockTransactions.filter(function(txn) {
              return txn.transactionDate >= dateRange.startDate && txn.transactionDate <= dateRange.endDate;
            });
          }
          deferred.resolve(angular.copy(filtered));
        }, 400);
        return deferred.promise;
      };
    }]);
})();