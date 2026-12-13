(function() {
  'use strict';
  angular.module('app.transactions')
    .service('TransactionDataService', ['$http', '$q', 'API_BASE_URL', function($http, $q, API_BASE_URL) {
      var self = this;
      self.fetchTransactions = function(userId, searchCriteria, paginationParams) {
        var deferred = $q.defer();
        var mockTransactions = [
          { transactionId: 'txn-001', cardId: 'card-001', merchantName: 'Starbucks', merchantCategoryCode: '5812', amount: 15.50, currency: 'USD', transactionDate: new Date('2024-01-15'), transactionType: 'Purchase', status: 'Posted', description: 'Coffee' },
          { transactionId: 'txn-002', cardId: 'card-001', merchantName: 'Shell Gas', merchantCategoryCode: '5541', amount: 45.00, currency: 'USD', transactionDate: new Date('2024-01-14'), transactionType: 'Purchase', status: 'Posted', description: 'Fuel' },
          { transactionId: 'txn-003', cardId: 'card-002', merchantName: 'Amazon', merchantCategoryCode: '5311', amount: 120.00, currency: 'USD', transactionDate: new Date('2024-01-13'), transactionType: 'Purchase', status: 'Posted', description: 'Shopping' },
          { transactionId: 'txn-004', cardId: 'card-002', merchantName: 'Delta Airlines', merchantCategoryCode: '4511', amount: 350.00, currency: 'USD', transactionDate: new Date('2024-01-12'), transactionType: 'Purchase', status: 'Posted', description: 'Flight ticket' },
          { transactionId: 'txn-005', cardId: 'card-003', merchantName: 'Netflix', merchantCategoryCode: '7832', amount: 15.99, currency: 'USD', transactionDate: new Date('2024-01-11'), transactionType: 'Purchase', status: 'Posted', description: 'Subscription' },
          { transactionId: 'txn-006', cardId: 'card-003', merchantName: 'Walmart', merchantCategoryCode: '5311', amount: 85.30, currency: 'USD', transactionDate: new Date('2024-01-10'), transactionType: 'Purchase', status: 'Posted', description: 'Groceries' },
          { transactionId: 'txn-007', cardId: 'card-001', merchantName: 'CVS Pharmacy', merchantCategoryCode: '8011', amount: 32.50, currency: 'USD', transactionDate: new Date('2024-01-09'), transactionType: 'Purchase', status: 'Posted', description: 'Medicine' },
          { transactionId: 'txn-008', cardId: 'card-002', merchantName: 'Electric Company', merchantCategoryCode: '4900', amount: 125.00, currency: 'USD', transactionDate: new Date('2024-01-08'), transactionType: 'Purchase', status: 'Posted', description: 'Utility bill' }
        ];
        var filteredTransactions = mockTransactions;
        if (searchCriteria && searchCriteria.merchantName) {
          filteredTransactions = _.filter(filteredTransactions, function(txn) {
            return txn.merchantName.toLowerCase().indexOf(searchCriteria.merchantName.toLowerCase()) !== -1;
          });
        }
        if (searchCriteria && searchCriteria.startDate && searchCriteria.endDate) {
          filteredTransactions = _.filter(filteredTransactions, function(txn) {
            return txn.transactionDate >= searchCriteria.startDate && txn.transactionDate <= searchCriteria.endDate;
          });
        }
        var pageSize = paginationParams.pageSize || 10;
        var currentPage = paginationParams.currentPage || 1;
        var startIndex = (currentPage - 1) * pageSize;
        var endIndex = startIndex + pageSize;
        var paginatedTransactions = filteredTransactions.slice(startIndex, endIndex);
        var result = {
          transactions: paginatedTransactions,
          pagination: {
            currentPage: currentPage,
            pageSize: pageSize,
            totalRecords: filteredTransactions.length,
            totalPages: Math.ceil(filteredTransactions.length / pageSize)
          }
        };
        deferred.resolve(result);
        return deferred.promise;
      };
    }]);
})();