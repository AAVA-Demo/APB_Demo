(function() {
  'use strict';
  angular.module('creditCardApp').factory('TransactionDataFactory', ['$http', '$q', function($http, $q) {
    const mockTransactions = [
      {transactionId: 'T001', cardId: 'C001', amount: 1200, category: 'Food & Dining', merchant: 'Restaurant A', transactionDate: new Date('2024-12-01'), description: 'Dinner'},
      {transactionId: 'T002', cardId: 'C001', amount: 800, category: 'Fuel', merchant: 'Gas Station B', transactionDate: new Date('2024-12-03'), description: 'Fuel'},
      {transactionId: 'T003', cardId: 'C001', amount: 3500, category: 'Shopping', merchant: 'Mall C', transactionDate: new Date('2024-12-05'), description: 'Clothing'},
      {transactionId: 'T004', cardId: 'C002', amount: 2000, category: 'Travel', merchant: 'Airline D', transactionDate: new Date('2024-12-07'), description: 'Flight'},
      {transactionId: 'T005', cardId: 'C002', amount: 500, category: 'Entertainment', merchant: 'Cinema E', transactionDate: new Date('2024-12-10'), description: 'Movie'},
      {transactionId: 'T006', cardId: 'C003', amount: 1500, category: 'Utilities', merchant: 'Electric Co', transactionDate: new Date('2024-12-12'), description: 'Bill'},
      {transactionId: 'T007', cardId: 'C003', amount: 2500, category: 'Healthcare', merchant: 'Hospital F', transactionDate: new Date('2024-12-14'), description: 'Checkup'},
      {transactionId: 'T008', cardId: 'C001', amount: 1800, category: 'Education', merchant: 'School G', transactionDate: new Date('2024-12-16'), description: 'Tuition'},
      {transactionId: 'T009', cardId: 'C002', amount: 600, category: 'Miscellaneous', merchant: 'Store H', transactionDate: new Date('2024-12-18'), description: 'Other'},
      {transactionId: 'T010', cardId: 'C003', amount: 2200, category: 'Food & Dining', merchant: 'Restaurant I', transactionDate: new Date('2024-12-20'), description: 'Party'},
      {transactionId: 'T011', cardId: 'C001', amount: 950, category: 'Shopping', merchant: 'Store J', transactionDate: new Date('2024-11-05'), description: 'Electronics'},
      {transactionId: 'T012', cardId: 'C002', amount: 1100, category: 'Travel', merchant: 'Hotel K', transactionDate: new Date('2024-11-10'), description: 'Stay'},
      {transactionId: 'T013', cardId: 'C003', amount: 3200, category: 'Shopping', merchant: 'Mall L', transactionDate: new Date('2024-11-15'), description: 'Furniture'},
      {transactionId: 'T014', cardId: 'C001', amount: 700, category: 'Fuel', merchant: 'Gas M', transactionDate: new Date('2024-10-08'), description: 'Fuel'},
      {transactionId: 'T015', cardId: 'C002', amount: 1400, category: 'Food & Dining', merchant: 'Restaurant N', transactionDate: new Date('2024-10-12'), description: 'Lunch'}
    ];
    return {
      fetchTransactions: function(filters) {
        const deferred = $q.defer();
        setTimeout(function() {
          deferred.resolve({data: mockTransactions});
        }, 300);
        return deferred.promise;
      }
    };
  }]);
})();