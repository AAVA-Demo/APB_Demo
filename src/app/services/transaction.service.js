(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('TransactionService', ['$http', '$q', function($http, $q) {
      var mockTransactions = [
        {transactionId: 'T001', cardId: 'C001', amount: 1250, currency: 'USD', date: new Date('2024-01-15'), merchantName: 'Amazon', category: 'Shopping', description: 'Electronics purchase', status: 'Completed'},
        {transactionId: 'T002', cardId: 'C001', amount: 450, currency: 'USD', date: new Date('2024-01-16'), merchantName: 'Shell Gas', category: 'Fuel', description: 'Gas refill', status: 'Completed'},
        {transactionId: 'T003', cardId: 'C002', amount: 850, currency: 'USD', date: new Date('2024-01-17'), merchantName: 'Olive Garden', category: 'Food & Dining', description: 'Dinner', status: 'Completed'},
        {transactionId: 'T004', cardId: 'C003', amount: 2200, currency: 'USD', date: new Date('2024-01-18'), merchantName: 'Delta Airlines', category: 'Travel', description: 'Flight booking', status: 'Completed'},
        {transactionId: 'T005', cardId: 'C001', amount: 350, currency: 'USD', date: new Date('2024-01-19'), merchantName: 'Netflix', category: 'Entertainment', description: 'Subscription', status: 'Completed'},
        {transactionId: 'T006', cardId: 'C002', amount: 180, currency: 'USD', date: new Date('2024-01-20'), merchantName: 'Electric Company', category: 'Utilities', description: 'Monthly bill', status: 'Completed'},
        {transactionId: 'T007', cardId: 'C003', amount: 500, currency: 'USD', date: new Date('2024-01-21'), merchantName: 'CVS Pharmacy', category: 'Healthcare', description: 'Prescription', status: 'Completed'},
        {transactionId: 'T008', cardId: 'C001', amount: 1200, currency: 'USD', date: new Date('2024-01-22'), merchantName: 'University', category: 'Education', description: 'Course fee', status: 'Completed'},
        {transactionId: 'T009', cardId: 'C002', amount: 95, currency: 'USD', date: new Date('2024-01-23'), merchantName: 'Office Depot', category: 'Miscellaneous', description: 'Office supplies', status: 'Completed'},
        {transactionId: 'T010', cardId: 'C003', amount: 650, currency: 'USD', date: new Date('2024-01-24'), merchantName: 'Target', category: 'Shopping', description: 'Household items', status: 'Completed'}
      ];
      return {
        getTransactions: function(page, size, filters) {
          var deferred = $q.defer();
          setTimeout(function() {
            var filtered = angular.copy(mockTransactions);
            if (filters) {
              if (filters.cardId) {
                filtered = filtered.filter(function(t) { return t.cardId === filters.cardId; });
              }
              if (filters.category) {
                filtered = filtered.filter(function(t) { return t.category === filters.category; });
              }
              if (filters.searchTerm) {
                var term = filters.searchTerm.toLowerCase();
                filtered = filtered.filter(function(t) {
                  return t.merchantName.toLowerCase().indexOf(term) !== -1 || t.description.toLowerCase().indexOf(term) !== -1;
                });
              }
            }
            var start = ((page || 1) - 1) * (size || 20);
            var end = start + (size || 20);
            var paginated = filtered.slice(start, end);
            deferred.resolve({
              transactions: paginated,
              pagination: {
                currentPage: page || 1,
                pageSize: size || 20,
                totalRecords: filtered.length,
                totalPages: Math.ceil(filtered.length / (size || 20))
              }
            });
          }, 300);
          return deferred.promise;
        },
        getTransactionById: function(id) {
          var deferred = $q.defer();
          setTimeout(function() {
            var transaction = mockTransactions.find(function(t) { return t.transactionId === id; });
            if (transaction) {
              deferred.resolve(angular.copy(transaction));
            } else {
              deferred.reject('Transaction not found');
            }
          }, 200);
          return deferred.promise;
        }
      };
    }]);
})();