(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('TransactionDataFactory', TransactionDataFactory);
  TransactionDataFactory.$inject = ['$http', '$q', 'API_BASE_URL'];
  function TransactionDataFactory($http, $q, API_BASE_URL) {
    var mockTransactions = [
      {transactionId: 'T001', cardId: 'CC001', amount: 85.50, category: 'Food & Dining', merchant: 'Restaurant A', transactionDate: new Date('2024-01-15'), description: 'Dinner'},
      {transactionId: 'T002', cardId: 'CC001', amount: 45.00, category: 'Fuel', merchant: 'Gas Station B', transactionDate: new Date('2024-01-14'), description: 'Fuel'},
      {transactionId: 'T003', cardId: 'CC002', amount: 250.00, category: 'Shopping', merchant: 'Mall C', transactionDate: new Date('2024-01-13'), description: 'Clothing'},
      {transactionId: 'T004', cardId: 'CC002', amount: 500.00, category: 'Travel', merchant: 'Airline D', transactionDate: new Date('2024-01-12'), description: 'Flight'},
      {transactionId: 'T005', cardId: 'CC003', amount: 120.00, category: 'Entertainment', merchant: 'Cinema E', transactionDate: new Date('2024-01-11'), description: 'Movie'},
      {transactionId: 'T006', cardId: 'CC003', amount: 75.00, category: 'Utilities', merchant: 'Electric Co', transactionDate: new Date('2024-01-10'), description: 'Electricity'},
      {transactionId: 'T007', cardId: 'CC004', amount: 200.00, category: 'Healthcare', merchant: 'Clinic F', transactionDate: new Date('2024-01-09'), description: 'Checkup'},
      {transactionId: 'T008', cardId: 'CC004', amount: 150.00, category: 'Education', merchant: 'Bookstore G', transactionDate: new Date('2024-01-08'), description: 'Books'},
      {transactionId: 'T009', cardId: 'CC005', amount: 50.00, category: 'Miscellaneous', merchant: 'Store H', transactionDate: new Date('2024-01-07'), description: 'Misc'},
      {transactionId: 'T010', cardId: 'CC001', amount: 95.00, category: 'Food & Dining', merchant: 'Restaurant I', transactionDate: new Date('2024-01-06'), description: 'Lunch'},
      {transactionId: 'T011', cardId: 'CC002', amount: 300.00, category: 'Shopping', merchant: 'Electronics J', transactionDate: new Date('2024-01-05'), description: 'Gadget'},
      {transactionId: 'T012', cardId: 'CC003', amount: 180.00, category: 'Food & Dining', merchant: 'Restaurant K', transactionDate: new Date('2024-01-04'), description: 'Dinner'},
      {transactionId: 'T013', cardId: 'CC001', amount: 60.00, category: 'Fuel', merchant: 'Gas Station L', transactionDate: new Date('2023-12-28'), description: 'Fuel'},
      {transactionId: 'T014', cardId: 'CC002', amount: 400.00, category: 'Travel', merchant: 'Hotel M', transactionDate: new Date('2023-12-25'), description: 'Hotel'},
      {transactionId: 'T015', cardId: 'CC003', amount: 220.00, category: 'Shopping', merchant: 'Mall N', transactionDate: new Date('2023-12-20'), description: 'Gifts'},
      {transactionId: 'T016', cardId: 'CC004', amount: 100.00, category: 'Entertainment', merchant: 'Concert O', transactionDate: new Date('2023-12-15'), description: 'Concert'},
      {transactionId: 'T017', cardId: 'CC005', amount: 80.00, category: 'Utilities', merchant: 'Water Co', transactionDate: new Date('2023-12-10'), description: 'Water'},
      {transactionId: 'T018', cardId: 'CC001', amount: 150.00, category: 'Healthcare', merchant: 'Pharmacy P', transactionDate: new Date('2023-11-28'), description: 'Medicine'},
      {transactionId: 'T019', cardId: 'CC002', amount: 300.00, category: 'Education', merchant: 'Course Q', transactionDate: new Date('2023-11-20'), description: 'Course'},
      {transactionId: 'T020', cardId: 'CC003', amount: 90.00, category: 'Miscellaneous', merchant: 'Store R', transactionDate: new Date('2023-11-15'), description: 'Misc'}
    ];
    return {
      fetchTransactions: function(period) {
        var deferred = $q.defer();
        setTimeout(function() {
          var now = new Date();
          var monthsBack = period === 'Last 6 Months' ? 6 : 3;
          var cutoffDate = new Date(now.getFullYear(), now.getMonth() - monthsBack, 1);
          var filtered = mockTransactions.filter(function(t) {
            return new Date(t.transactionDate) >= cutoffDate;
          });
          deferred.resolve(filtered);
        }, 300);
        return deferred.promise;
      },
      fetchTransactionsByCard: function(cardId) {
        var deferred = $q.defer();
        setTimeout(function() {
          var filtered = mockTransactions.filter(function(t) {
            return t.cardId === cardId;
          });
          deferred.resolve(filtered);
        }, 200);
        return deferred.promise;
      }
    };
  }
})();