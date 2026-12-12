(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('TransactionDataService', ['$http', '$q', '$cacheFactory', function($http, $q, $cacheFactory) {
      var cache = $cacheFactory('transactionCache');
      var mockTransactions = [
        {transactionId: 'T001', cardId: 'C001', amount: 1250, currency: 'USD', date: new Date('2024-01-15'), merchantName: 'Amazon', category: 'Shopping', description: 'Electronics', status: 'Completed'},
        {transactionId: 'T002', cardId: 'C001', amount: 450, currency: 'USD', date: new Date('2024-02-16'), merchantName: 'Shell', category: 'Fuel', description: 'Gas', status: 'Completed'},
        {transactionId: 'T003', cardId: 'C002', amount: 850, currency: 'USD', date: new Date('2024-03-17'), merchantName: 'Olive Garden', category: 'Food & Dining', description: 'Dinner', status: 'Completed'},
        {transactionId: 'T004', cardId: 'C003', amount: 2200, currency: 'USD', date: new Date('2024-04-18'), merchantName: 'Delta', category: 'Travel', description: 'Flight', status: 'Completed'},
        {transactionId: 'T005', cardId: 'C001', amount: 350, currency: 'USD', date: new Date('2024-05-19'), merchantName: 'Netflix', category: 'Entertainment', description: 'Subscription', status: 'Completed'},
        {transactionId: 'T006', cardId: 'C002', amount: 180, currency: 'USD', date: new Date('2024-06-20'), merchantName: 'Electric Co', category: 'Utilities', description: 'Bill', status: 'Completed'},
        {transactionId: 'T007', cardId: 'C003', amount: 500, currency: 'USD', date: new Date('2024-07-21'), merchantName: 'CVS', category: 'Healthcare', description: 'Prescription', status: 'Completed'},
        {transactionId: 'T008', cardId: 'C001', amount: 1200, currency: 'USD', date: new Date('2024-08-22'), merchantName: 'University', category: 'Education', description: 'Course', status: 'Completed'},
        {transactionId: 'T009', cardId: 'C002', amount: 95, currency: 'USD', date: new Date('2024-09-23'), merchantName: 'Office Depot', category: 'Miscellaneous', description: 'Supplies', status: 'Completed'},
        {transactionId: 'T010', cardId: 'C003', amount: 650, currency: 'USD', date: new Date('2024-10-24'), merchantName: 'Target', category: 'Shopping', description: 'Household', status: 'Completed'}
      ];
      return {
        getTransactions: function(dateRange) {
          var cacheKey = JSON.stringify(dateRange);
          var cached = cache.get(cacheKey);
          if (cached) {
            var deferred = $q.defer();
            deferred.resolve(cached);
            return deferred.promise;
          }
          var deferred = $q.defer();
          setTimeout(function() {
            var result = angular.copy(mockTransactions);
            cache.put(cacheKey, result);
            deferred.resolve(result);
          }, 300);
          return deferred.promise;
        },
        getCategorizedTransactions: function(months) {
          var deferred = $q.defer();
          setTimeout(function() {
            deferred.resolve(angular.copy(mockTransactions));
          }, 400);
          return deferred.promise;
        }
      };
    }]);
})();