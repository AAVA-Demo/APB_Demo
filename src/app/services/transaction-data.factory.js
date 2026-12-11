(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('TransactionDataFactory', ['$http', '$q', function($http, $q) {
      var factory = {};
      var allMockTransactions = [
        {transactionId: 'T001', cardId: 'C001', amount: 150, category: 'Food & Dining', date: new Date('2024-01-15'), merchantName: 'Restaurant A'},
        {transactionId: 'T002', cardId: 'C001', amount: 80, category: 'Fuel', date: new Date('2024-01-18'), merchantName: 'Gas Station'},
        {transactionId: 'T003', cardId: 'C001', amount: 200, category: 'Shopping', date: new Date('2024-01-20'), merchantName: 'Store B'},
        {transactionId: 'T004', cardId: 'C002', amount: 300, category: 'Travel', date: new Date('2024-01-10'), merchantName: 'Airline'},
        {transactionId: 'T005', cardId: 'C002', amount: 50, category: 'Entertainment', date: new Date('2024-01-22'), merchantName: 'Cinema'},
        {transactionId: 'T006', cardId: 'C003', amount: 120, category: 'Utilities', date: new Date('2024-01-05'), merchantName: 'Electric Co'},
        {transactionId: 'T007', cardId: 'C003', amount: 90, category: 'Healthcare', date: new Date('2024-01-12'), merchantName: 'Pharmacy'},
        {transactionId: 'T008', cardId: 'C001', amount: 45, category: 'Education', date: new Date('2023-12-20'), merchantName: 'Bookstore'},
        {transactionId: 'T009', cardId: 'C002', amount: 30, category: 'Miscellaneous', date: new Date('2023-12-15'), merchantName: 'Other'},
        {transactionId: 'T010', cardId: 'C001', amount: 180, category: 'Food & Dining', date: new Date('2023-11-10'), merchantName: 'Restaurant B'},
        {transactionId: 'T011', cardId: 'C002', amount: 250, category: 'Travel', date: new Date('2023-11-20'), merchantName: 'Hotel'}
      ];
      factory.fetchTransactions = function(dateRange) {
        var deferred = $q.defer();
        setTimeout(function() {
          deferred.resolve(angular.copy(allMockTransactions));
        }, 300);
        return deferred.promise;
      };
      return factory;
    }]);
})();