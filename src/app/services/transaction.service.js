(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('TransactionService', ['$http', '$q', '$cacheFactory', function($http, $q, $cacheFactory) {
      var cache = $cacheFactory('transactionCache');
      
      this.getTransactions = function(filter) {
        var cacheKey = JSON.stringify(filter || {});
        var cached = cache.get(cacheKey);
        if (cached) {
          return $q.resolve(cached);
        }
        return this.fetchTransactions(filter).then(function(data) {
          cache.put(cacheKey, data);
          return data;
        });
      };
      
      this.fetchTransactions = function(filter) {
        var mockTransactions = [
          {id: 'txn001', cardId: 'card001', amount: 125.50, merchant: 'Starbucks', description: 'Coffee', category: 'Food & Dining', date: new Date('2024-01-15'), status: 'completed'},
          {id: 'txn002', cardId: 'card001', amount: 450.00, merchant: 'Shell Gas', description: 'Fuel', category: 'Fuel', date: new Date('2024-01-14'), status: 'completed'},
          {id: 'txn003', cardId: 'card002', amount: 1200.00, merchant: 'Amazon', description: 'Electronics', category: 'Shopping', date: new Date('2024-01-13'), status: 'completed'},
          {id: 'txn004', cardId: 'card001', amount: 85.75, merchant: 'Walmart', description: 'Groceries', category: 'Food & Dining', date: new Date('2024-01-12'), status: 'completed'},
          {id: 'txn005', cardId: 'card003', amount: 2500.00, merchant: 'Delta Airlines', description: 'Flight tickets', category: 'Travel', date: new Date('2024-01-10'), status: 'completed'},
          {id: 'txn006', cardId: 'card002', amount: 65.00, merchant: 'Netflix', description: 'Subscription', category: 'Entertainment', date: new Date('2024-01-09'), status: 'completed'},
          {id: 'txn007', cardId: 'card001', amount: 320.00, merchant: 'Verizon', description: 'Phone bill', category: 'Utilities', date: new Date('2024-01-08'), status: 'completed'},
          {id: 'txn008', cardId: 'card003', amount: 180.00, merchant: 'CVS Pharmacy', description: 'Medication', category: 'Healthcare', date: new Date('2024-01-07'), status: 'completed'},
          {id: 'txn009', cardId: 'card002', amount: 950.00, merchant: 'Coursera', description: 'Online course', category: 'Education', date: new Date('2024-01-06'), status: 'completed'},
          {id: 'txn010', cardId: 'card001', amount: 45.00, merchant: 'Misc Store', description: 'Other', category: 'Miscellaneous', date: new Date('2024-01-05'), status: 'completed'}
        ];
        return $q.resolve(mockTransactions);
      };
    }]);