(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('cardDataService', ['$http', '$q', function($http, $q) {
      const self = this;
      const mockTransactions = {
        'card-001': [
          { transactionId: 'txn-001', amount: 45.50, merchant: 'Starbucks', date: new Date('2024-01-15'), category: 'Food & Dining' },
          { transactionId: 'txn-002', amount: 120.00, merchant: 'Shell Gas', date: new Date('2024-01-14'), category: 'Fuel' },
          { transactionId: 'txn-003', amount: 89.99, merchant: 'Amazon', date: new Date('2024-01-13'), category: 'Shopping' }
        ],
        'card-002': [
          { transactionId: 'txn-004', amount: 250.00, merchant: 'Delta Airlines', date: new Date('2024-01-12'), category: 'Travel' },
          { transactionId: 'txn-005', amount: 65.00, merchant: 'Netflix', date: new Date('2024-01-11'), category: 'Entertainment' }
        ],
        'card-003': [
          { transactionId: 'txn-006', amount: 1200.00, merchant: 'Apple Store', date: new Date('2024-01-10'), category: 'Shopping' },
          { transactionId: 'txn-007', amount: 150.00, merchant: 'Whole Foods', date: new Date('2024-01-09'), category: 'Food & Dining' }
        ]
      };
      self.fetchCardDetails = (cardIds) => {
        return $q((resolve) => {
          setTimeout(() => {
            resolve(cardIds.map(id => ({
              cardId: id,
              transactions: mockTransactions[id] || []
            })));
          }, 200);
        });
      };
    }]);
})();