(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('TransactionFactory', ['$q', '$timeout', '$log', function($q, $timeout, $log) {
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
        {id: 'txn010', cardId: 'card003', amount: 3500, category: 'Shopping', description: 'Clothing', transactionDate: new Date('2024-11-15'), merchantName: 'Macys'}
      ];
      return {
        fetchCardTransactions: function(cardId) {
          var deferred = $q.defer();
          $timeout(function() {
            $log.info('TransactionFactory: Fetching transactions for card ' + cardId);
            var filtered = mockTransactions.filter(function(txn) { return txn.cardId === cardId; });
            deferred.resolve(angular.copy(filtered));
          }, 300);
          return deferred.promise;
        }
      };
    }]);
})();