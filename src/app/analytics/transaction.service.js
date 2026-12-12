(function() {
  'use strict';
  angular.module('creditCardApp.analytics')
    .service('TransactionService', ['$q', 'ApiService', function($q, ApiService) {
      this.getTransactions = function() {
        return ApiService.get('/transactions')
          .catch(function() {
            var mockTransactions = [
              { transactionId: 'txn-001', cardId: 'card-001', date: '2024-06-15', amount: 125.50, merchant: 'Starbucks', category: 'Food & Dining' },
              { transactionId: 'txn-002', cardId: 'card-001', date: '2024-06-14', amount: 65.00, merchant: 'Shell Gas', category: 'Fuel' },
              { transactionId: 'txn-003', cardId: 'card-002', date: '2024-06-13', amount: 450.00, merchant: 'Amazon', category: 'Shopping' },
              { transactionId: 'txn-004', cardId: 'card-002', date: '2024-06-12', amount: 1200.00, merchant: 'Delta Airlines', category: 'Travel' },
              { transactionId: 'txn-005', cardId: 'card-003', date: '2024-06-11', amount: 85.00, merchant: 'AMC Theaters', category: 'Entertainment' },
              { transactionId: 'txn-006', cardId: 'card-001', date: '2024-06-10', amount: 220.00, merchant: 'Electric Company', category: 'Utilities' },
              { transactionId: 'txn-007', cardId: 'card-002', date: '2024-06-09', amount: 350.00, merchant: 'City Hospital', category: 'Healthcare' },
              { transactionId: 'txn-008', cardId: 'card-003', date: '2024-06-08', amount: 500.00, merchant: 'University Bookstore', category: 'Education' },
              { transactionId: 'txn-009', cardId: 'card-001', date: '2024-06-07', amount: 45.00, merchant: 'Post Office', category: 'Miscellaneous' },
              { transactionId: 'txn-010', cardId: 'card-002', date: '2024-06-06', amount: 180.00, merchant: 'Olive Garden', category: 'Food & Dining' },
              { transactionId: 'txn-011', cardId: 'card-003', date: '2024-06-05', amount: 75.00, merchant: 'Chevron', category: 'Fuel' },
              { transactionId: 'txn-012', cardId: 'card-001', date: '2024-06-04', amount: 320.00, merchant: 'Best Buy', category: 'Shopping' },
              { transactionId: 'txn-013', cardId: 'card-002', date: '2024-06-03', amount: 850.00, merchant: 'Marriott Hotel', category: 'Travel' },
              { transactionId: 'txn-014', cardId: 'card-003', date: '2024-06-02', amount: 95.00, merchant: 'Netflix', category: 'Entertainment' },
              { transactionId: 'txn-015', cardId: 'card-001', date: '2024-06-01', amount: 150.00, merchant: 'Water Company', category: 'Utilities' }
            ];
            return $q.resolve(mockTransactions);
          });
      };
    }]);
})();