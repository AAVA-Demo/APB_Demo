(function() {
  'use strict';
  angular.module('creditCardApp').factory('transactionService', ['$q', function($q) {
    const mockTransactions = [
      { transactionId: 'txn-001', cardId: 'card-001', merchantName: 'Starbucks', amount: 45.50, transactionDate: new Date('2024-01-15'), category: 'Food & Dining', description: 'Coffee' },
      { transactionId: 'txn-002', cardId: 'card-001', merchantName: 'Shell Gas', amount: 60.00, transactionDate: new Date('2024-01-18'), category: 'Fuel', description: 'Gas' },
      { transactionId: 'txn-003', cardId: 'card-002', merchantName: 'Amazon', amount: 150.00, transactionDate: new Date('2024-01-20'), category: 'Shopping', description: 'Electronics' },
      { transactionId: 'txn-004', cardId: 'card-002', merchantName: 'Delta Airlines', amount: 450.00, transactionDate: new Date('2024-01-22'), category: 'Travel', description: 'Flight' },
      { transactionId: 'txn-005', cardId: 'card-003', merchantName: 'Netflix', amount: 15.99, transactionDate: new Date('2024-01-25'), category: 'Entertainment', description: 'Subscription' },
      { transactionId: 'txn-006', cardId: 'card-003', merchantName: 'Electric Company', amount: 120.00, transactionDate: new Date('2024-01-28'), category: 'Utilities', description: 'Electricity' },
      { transactionId: 'txn-007', cardId: 'card-001', merchantName: 'CVS Pharmacy', amount: 35.00, transactionDate: new Date('2024-02-02'), category: 'Healthcare', description: 'Medicine' },
      { transactionId: 'txn-008', cardId: 'card-002', merchantName: 'Coursera', amount: 49.00, transactionDate: new Date('2024-02-05'), category: 'Education', description: 'Online Course' },
      { transactionId: 'txn-009', cardId: 'card-003', merchantName: 'Misc Store', amount: 25.00, transactionDate: new Date('2024-02-08'), category: 'Miscellaneous', description: 'Other' },
      { transactionId: 'txn-010', cardId: 'card-001', merchantName: 'Olive Garden', amount: 85.00, transactionDate: new Date('2024-02-10'), category: 'Food & Dining', description: 'Dinner' },
      { transactionId: 'txn-011', cardId: 'card-002', merchantName: 'Chevron', amount: 55.00, transactionDate: new Date('2024-02-12'), category: 'Fuel', description: 'Gas' },
      { transactionId: 'txn-012', cardId: 'card-003', merchantName: 'Best Buy', amount: 200.00, transactionDate: new Date('2024-02-15'), category: 'Shopping', description: 'Gadgets' }
    ];
    return {
      getTransactions: function(userId, dateRange, cardId) {
        let filtered = angular.copy(mockTransactions);
        if (cardId) {
          filtered = filtered.filter(function(txn) { return txn.cardId === cardId; });
        }
        if (dateRange && dateRange.start && dateRange.end) {
          filtered = filtered.filter(function(txn) {
            const txnDate = new Date(txn.transactionDate);
            return txnDate >= dateRange.start && txnDate <= dateRange.end;
          });
        }
        return $q.resolve(filtered);
      },
      getCardSpending: function(cardId) {
        return this.getTransactions('user-123', null, cardId).then(function(txns) {
          const monthlySpend = txns.reduce(function(sum, txn) { return sum + txn.amount; }, 0);
          return { cardId: cardId, monthlySpend: monthlySpend, lastUpdated: new Date() };
        });
      }
    };
  }]);
})();