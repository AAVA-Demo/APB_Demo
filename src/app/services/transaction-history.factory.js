(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('TransactionHistoryFactory', ['$q', '$timeout', '$log', function($q, $timeout, $log) {
      var mockTransactions = [
        {id: 'txn001', cardId: 'card001', amount: 2500, category: 'Food & Dining', description: 'Restaurant', transactionDate: new Date('2024-12-05'), merchantName: 'Olive Garden'},
        {id: 'txn002', cardId: 'card001', amount: 5000, category: 'Shopping', description: 'Electronics', transactionDate: new Date('2024-12-10'), merchantName: 'Best Buy'},
        {id: 'txn003', cardId: 'card002', amount: 3000, category: 'Fuel', description: 'Gas Station', transactionDate: new Date('2024-12-08'), merchantName: 'Shell'},
        {id: 'txn004', cardId: 'card003', amount: 8000, category: 'Travel', description: 'Flight Booking', transactionDate: new Date('2024-12-12'), merchantName: 'Delta Airlines'},
        {id: 'txn005', cardId: 'card001', amount: 1500, category: 'Entertainment', description: 'Movie Tickets', transactionDate: new Date('2024-12-15'), merchantName: 'AMC Theatres'},
        {id: 'txn006', cardId: 'card002', amount: 2000, category: 'Utilities', description: 'Electric Bill', transactionDate: new Date('2024-12-01'), merchantName: 'City Power'},
        {id: 'txn007', cardId: 'card003', amount: 4000, category: 'Healthcare', description: 'Medical Checkup', transactionDate: new Date('2024-12-18'), merchantName: 'City Hospital'},
        {id: 'txn008', cardId: 'card001', amount: 1200, category: 'Education', description: 'Online Course', transactionDate: new Date('2024-11-20'), merchantName: 'Coursera'},
        {id: 'txn009', cardId: 'card002', amount: 800, category: 'Miscellaneous', description: 'Gift Purchase', transactionDate: new Date('2024-11-25'), merchantName: 'Amazon'},
        {id: 'txn010', cardId: 'card003', amount: 3500, category: 'Shopping', description: 'Clothing', transactionDate: new Date('2024-11-15'), merchantName: 'Macys'},
        {id: 'txn011', cardId: 'card001', amount: 2200, category: 'Food & Dining', description: 'Grocery', transactionDate: new Date('2024-11-10'), merchantName: 'Whole Foods'},
        {id: 'txn012', cardId: 'card002', amount: 1800, category: 'Fuel', description: 'Gas Station', transactionDate: new Date('2024-11-05'), merchantName: 'BP'},
        {id: 'txn013', cardId: 'card003', amount: 6000, category: 'Travel', description: 'Hotel Booking', transactionDate: new Date('2024-10-28'), merchantName: 'Marriott'},
        {id: 'txn014', cardId: 'card001', amount: 1000, category: 'Entertainment', description: 'Concert', transactionDate: new Date('2024-10-20'), merchantName: 'Live Nation'},
        {id: 'txn015', cardId: 'card002', amount: 2500, category: 'Utilities', description: 'Internet Bill', transactionDate: new Date('2024-10-15'), merchantName: 'Comcast'}
      ];
      return {
        getTransactionHistory: function(month) {
          var deferred = $q.defer();
          $timeout(function() {
            $log.info('TransactionHistoryFactory: Fetching transactions for month ' + month);
            var currentMonth = new Date().getMonth();
            var filtered = mockTransactions.filter(function(txn) {
              return new Date(txn.transactionDate).getMonth() === currentMonth;
            });
            deferred.resolve(angular.copy(filtered));
          }, 300);
          return deferred.promise;
        }
      };
    }]);
})();