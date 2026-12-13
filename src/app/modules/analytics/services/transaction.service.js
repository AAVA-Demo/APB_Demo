(function() {
  'use strict';
  angular.module('creditCard.analytics').factory('TransactionService', ['$http', '$q', 'API_CONFIG', function($http, $q, API_CONFIG) {
    var service = {
      getTransactions: getTransactions
    };
    return service;
    function getTransactions(dateRange) {
      var mockTransactions = [
        { transactionId: 'txn-001', cardId: 'card-001', amount: 85.50, category: 'Food & Dining', date: new Date('2026-12-01'), description: 'Restaurant', merchantName: 'Olive Garden' },
        { transactionId: 'txn-002', cardId: 'card-002', amount: 120.00, category: 'Fuel', date: new Date('2026-12-02'), description: 'Gas Station', merchantName: 'Shell' },
        { transactionId: 'txn-003', cardId: 'card-001', amount: 450.00, category: 'Shopping', date: new Date('2026-12-03'), description: 'Electronics', merchantName: 'Best Buy' },
        { transactionId: 'txn-004', cardId: 'card-003', amount: 200.00, category: 'Travel', date: new Date('2026-12-04'), description: 'Flight Ticket', merchantName: 'Delta Airlines' },
        { transactionId: 'txn-005', cardId: 'card-002', amount: 75.00, category: 'Entertainment', date: new Date('2026-12-05'), description: 'Movie Tickets', merchantName: 'AMC Theatres' },
        { transactionId: 'txn-006', cardId: 'card-001', amount: 150.00, category: 'Utilities', date: new Date('2026-12-06'), description: 'Electric Bill', merchantName: 'City Power' },
        { transactionId: 'txn-007', cardId: 'card-003', amount: 300.00, category: 'Healthcare', date: new Date('2026-12-07'), description: 'Doctor Visit', merchantName: 'City Hospital' },
        { transactionId: 'txn-008', cardId: 'card-002', amount: 500.00, category: 'Education', date: new Date('2026-12-08'), description: 'Course Fee', merchantName: 'Online University' },
        { transactionId: 'txn-009', cardId: 'card-001', amount: 50.00, category: 'Miscellaneous', date: new Date('2026-12-09'), description: 'Miscellaneous', merchantName: 'General Store' },
        { transactionId: 'txn-010', cardId: 'card-002', amount: 95.00, category: 'Food & Dining', date: new Date('2026-11-15'), description: 'Restaurant', merchantName: 'Cheesecake Factory' },
        { transactionId: 'txn-011', cardId: 'card-001', amount: 110.00, category: 'Fuel', date: new Date('2026-11-20'), description: 'Gas Station', merchantName: 'Chevron' },
        { transactionId: 'txn-012', cardId: 'card-003', amount: 600.00, category: 'Shopping', date: new Date('2026-11-25'), description: 'Clothing', merchantName: 'Nordstrom' },
        { transactionId: 'txn-013', cardId: 'card-002', amount: 180.00, category: 'Travel', date: new Date('2026-10-10'), description: 'Hotel', merchantName: 'Marriott' },
        { transactionId: 'txn-014', cardId: 'card-001', amount: 65.00, category: 'Entertainment', date: new Date('2026-10-15'), description: 'Concert', merchantName: 'Live Nation' },
        { transactionId: 'txn-015', cardId: 'card-003', amount: 140.00, category: 'Utilities', date: new Date('2026-10-20'), description: 'Water Bill', merchantName: 'City Water' }
      ];
      return $q.resolve(mockTransactions);
    }
  }]);
})();