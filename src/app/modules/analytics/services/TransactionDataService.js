(function() {
  'use strict';
  angular.module('spendingAnalytics')
    .service('TransactionDataService', ['$http', '$q', 'AuthService', function($http, $q, AuthService) {
      var self = this;
      var mockTransactions = [
        { transactionId: 'TXN001', cardId: 'CC001', amount: 150, merchant: 'Restaurant ABC', category: 'Food & Dining', transactionDate: new Date('2024-01-15'), description: 'Dinner' },
        { transactionId: 'TXN002', cardId: 'CC001', amount: 60, merchant: 'Gas Station XYZ', category: 'Fuel', transactionDate: new Date('2024-01-18'), description: 'Fuel' },
        { transactionId: 'TXN003', cardId: 'CC002', amount: 300, merchant: 'Shopping Mall', category: 'Shopping', transactionDate: new Date('2024-01-20'), description: 'Clothing' },
        { transactionId: 'TXN004', cardId: 'CC002', amount: 500, merchant: 'Airline ABC', category: 'Travel', transactionDate: new Date('2024-02-05'), description: 'Flight tickets' },
        { transactionId: 'TXN005', cardId: 'CC003', amount: 80, merchant: 'Cinema', category: 'Entertainment', transactionDate: new Date('2024-02-10'), description: 'Movie tickets' },
        { transactionId: 'TXN006', cardId: 'CC001', amount: 120, merchant: 'Electric Company', category: 'Utilities', transactionDate: new Date('2024-02-15'), description: 'Electricity bill' },
        { transactionId: 'TXN007', cardId: 'CC003', amount: 200, merchant: 'Hospital', category: 'Healthcare', transactionDate: new Date('2024-03-01'), description: 'Medical checkup' },
        { transactionId: 'TXN008', cardId: 'CC002', amount: 400, merchant: 'University', category: 'Education', transactionDate: new Date('2024-03-10'), description: 'Course fee' },
        { transactionId: 'TXN009', cardId: 'CC001', amount: 50, merchant: 'Misc Store', category: 'Miscellaneous', transactionDate: new Date('2024-03-15'), description: 'Misc items' },
        { transactionId: 'TXN010', cardId: 'CC003', amount: 180, merchant: 'Restaurant DEF', category: 'Food & Dining', transactionDate: new Date('2024-03-20'), description: 'Lunch' },
        { transactionId: 'TXN011', cardId: 'CC002', amount: 70, merchant: 'Gas Station ABC', category: 'Fuel', transactionDate: new Date('2024-04-05'), description: 'Fuel' },
        { transactionId: 'TXN012', cardId: 'CC001', amount: 250, merchant: 'Electronics Store', category: 'Shopping', transactionDate: new Date('2024-04-12'), description: 'Gadgets' }
      ];
      self.fetchTransactions = function(dateRange) {
        var deferred = $q.defer();
        setTimeout(function() {
          var filtered = mockTransactions.filter(function(txn) {
            return (!dateRange.startDate || txn.transactionDate >= dateRange.startDate) &&
                   (!dateRange.endDate || txn.transactionDate <= dateRange.endDate);
          });
          deferred.resolve(angular.copy(filtered));
        }, 500);
        return deferred.promise;
      };
    }]);
})();