(function() {
  'use strict';
  angular.module('creditCardApp').factory('TransactionDataFactory', ['$http', '$q', function($http, $q) {
    function fetchTransactions() {
      return $http.get('/api/transactions').then(function(response) {
        return response.data;
      }).catch(function(error) {
        return getMockTransactions();
      });
    }

    function getMockTransactions() {
      return [
        {id: 'txn-001', cardId: 'card-001', amount: 45.50, date: new Date('2024-01-15'), merchantName: 'Restaurant ABC', description: 'Dinner', category: 'Food & Dining'},
        {id: 'txn-002', cardId: 'card-001', amount: 60.00, date: new Date('2024-01-18'), merchantName: 'Gas Station', description: 'Fuel', category: 'Fuel'},
        {id: 'txn-003', cardId: 'card-002', amount: 120.00, date: new Date('2024-01-20'), merchantName: 'Shopping Mall', description: 'Clothes', category: 'Shopping'},
        {id: 'txn-004', cardId: 'card-002', amount: 300.00, date: new Date('2024-01-22'), merchantName: 'Airline', description: 'Flight ticket', category: 'Travel'},
        {id: 'txn-005', cardId: 'card-003', amount: 25.00, date: new Date('2024-01-25'), merchantName: 'Cinema', description: 'Movie tickets', category: 'Entertainment'},
        {id: 'txn-006', cardId: 'card-003', amount: 80.00, date: new Date('2024-01-28'), merchantName: 'Utility Company', description: 'Electric bill', category: 'Utilities'},
        {id: 'txn-007', cardId: 'card-001', amount: 150.00, date: new Date('2024-02-01'), merchantName: 'Hospital', description: 'Medical checkup', category: 'Healthcare'},
        {id: 'txn-008', cardId: 'card-002', amount: 200.00, date: new Date('2024-02-05'), merchantName: 'University', description: 'Course fee', category: 'Education'},
        {id: 'txn-009', cardId: 'card-003', amount: 35.00, date: new Date('2024-02-10'), merchantName: 'Grocery Store', description: 'Groceries', category: 'Food & Dining'},
        {id: 'txn-010', cardId: 'card-001', amount: 50.00, date: new Date('2024-02-12'), merchantName: 'Gas Station', description: 'Fuel', category: 'Fuel'},
        {id: 'txn-011', cardId: 'card-002', amount: 90.00, date: new Date('2024-02-15'), merchantName: 'Online Store', description: 'Electronics', category: 'Shopping'},
        {id: 'txn-012', cardId: 'card-003', amount: 15.00, date: new Date('2024-02-18'), merchantName: 'Coffee Shop', description: 'Coffee', category: 'Miscellaneous'}
      ];
    }

    return {
      fetchTransactions: fetchTransactions
    };
  }]);
})();