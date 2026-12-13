(function() {
  'use strict';
  angular.module('app.analytics')
    .service('TransactionDataService', ['$http', '$q', 'API_BASE_URL', 'SpendingCategoriesConstant', function($http, $q, API_BASE_URL, SpendingCategoriesConstant) {
      var self = this;
      self.fetchTransactions = function(userId, dateRange) {
        var deferred = $q.defer();
        var mockTransactions = [
          { transactionId: 'txn-001', cardId: 'card-001', merchantName: 'Starbucks', merchantCategoryCode: '5812', amount: 15.50, transactionDate: new Date('2024-01-15'), description: 'Coffee' },
          { transactionId: 'txn-002', cardId: 'card-001', merchantName: 'Shell Gas', merchantCategoryCode: '5541', amount: 45.00, transactionDate: new Date('2024-01-14'), description: 'Fuel' },
          { transactionId: 'txn-003', cardId: 'card-002', merchantName: 'Amazon', merchantCategoryCode: '5311', amount: 120.00, transactionDate: new Date('2024-01-13'), description: 'Shopping' },
          { transactionId: 'txn-004', cardId: 'card-002', merchantName: 'Delta Airlines', merchantCategoryCode: '4511', amount: 350.00, transactionDate: new Date('2024-01-12'), description: 'Flight ticket' },
          { transactionId: 'txn-005', cardId: 'card-003', merchantName: 'Netflix', merchantCategoryCode: '7832', amount: 15.99, transactionDate: new Date('2024-01-11'), description: 'Subscription' },
          { transactionId: 'txn-006', cardId: 'card-003', merchantName: 'Walmart', merchantCategoryCode: '5311', amount: 85.30, transactionDate: new Date('2024-01-10'), description: 'Groceries' },
          { transactionId: 'txn-007', cardId: 'card-001', merchantName: 'CVS Pharmacy', merchantCategoryCode: '8011', amount: 32.50, transactionDate: new Date('2024-01-09'), description: 'Medicine' },
          { transactionId: 'txn-008', cardId: 'card-002', merchantName: 'Electric Company', merchantCategoryCode: '4900', amount: 125.00, transactionDate: new Date('2024-01-08'), description: 'Utility bill' },
          { transactionId: 'txn-009', cardId: 'card-001', merchantName: 'Chipotle', merchantCategoryCode: '5812', amount: 22.50, transactionDate: new Date('2023-12-28'), description: 'Lunch' },
          { transactionId: 'txn-010', cardId: 'card-002', merchantName: 'Target', merchantCategoryCode: '5311', amount: 95.00, transactionDate: new Date('2023-12-25'), description: 'Shopping' },
          { transactionId: 'txn-011', cardId: 'card-003', merchantName: 'Uber', merchantCategoryCode: '4121', amount: 28.00, transactionDate: new Date('2023-12-20'), description: 'Transportation' },
          { transactionId: 'txn-012', cardId: 'card-001', merchantName: 'BP Gas', merchantCategoryCode: '5541', amount: 52.00, transactionDate: new Date('2023-12-18'), description: 'Fuel' }
        ];
        var enrichedTransactions = _.map(mockTransactions, function(txn) {
          txn.category = SpendingCategoriesConstant.getCategoryByMCC(txn.merchantCategoryCode);
          return txn;
        });
        deferred.resolve(enrichedTransactions);
        return deferred.promise;
      };
    }]);
})();