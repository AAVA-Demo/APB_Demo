(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('transactionDataService', ['$http', '$q', 'API_CONFIG', 'authService', function($http, $q, API_CONFIG, authService) {
      var service = {
        getTransactions: getTransactions
      };
      return service;
      function getTransactions(startDate, endDate) {
        var deferred = $q.defer();
        var mockTransactions = [
          {transactionId: 'T001', cardId: 'CC001', amount: 1500, category: 'Food & Dining', merchant: 'Restaurant ABC', date: '2024-01-15', description: 'Dinner'},
          {transactionId: 'T002', cardId: 'CC001', amount: 3000, category: 'Fuel', merchant: 'Gas Station XYZ', date: '2024-01-16', description: 'Fuel'},
          {transactionId: 'T003', cardId: 'CC002', amount: 5000, category: 'Shopping', merchant: 'Mall Store', date: '2024-01-17', description: 'Clothing'},
          {transactionId: 'T004', cardId: 'CC002', amount: 15000, category: 'Travel', merchant: 'Airline', date: '2024-01-18', description: 'Flight tickets'},
          {transactionId: 'T005', cardId: 'CC003', amount: 2000, category: 'Entertainment', merchant: 'Cinema', date: '2024-01-19', description: 'Movies'},
          {transactionId: 'T006', cardId: 'CC001', amount: 1200, category: 'Utilities', merchant: 'Electric Company', date: '2024-01-20', description: 'Electricity bill'},
          {transactionId: 'T007', cardId: 'CC003', amount: 3500, category: 'Healthcare', merchant: 'Hospital', date: '2024-01-21', description: 'Medical checkup'},
          {transactionId: 'T008', cardId: 'CC002', amount: 8000, category: 'Education', merchant: 'University', date: '2024-01-22', description: 'Course fee'},
          {transactionId: 'T009', cardId: 'CC001', amount: 800, category: 'Miscellaneous', merchant: 'General Store', date: '2024-01-23', description: 'Misc items'},
          {transactionId: 'T010', cardId: 'CC003', amount: 2500, category: 'Food & Dining', merchant: 'Cafe', date: '2024-01-24', description: 'Lunch'},
          {transactionId: 'T011', cardId: 'CC002', amount: 4000, category: 'Shopping', merchant: 'Electronics Store', date: '2024-01-25', description: 'Gadgets'},
          {transactionId: 'T012', cardId: 'CC001', amount: 1800, category: 'Fuel', merchant: 'Gas Station ABC', date: '2024-01-26', description: 'Fuel'},
          {transactionId: 'T013', cardId: 'CC003', amount: 6000, category: 'Travel', merchant: 'Hotel', date: '2024-01-27', description: 'Hotel booking'},
          {transactionId: 'T014', cardId: 'CC002', amount: 1500, category: 'Entertainment', merchant: 'Concert', date: '2024-01-28', description: 'Concert tickets'},
          {transactionId: 'T015', cardId: 'CC001', amount: 900, category: 'Utilities', merchant: 'Water Supply', date: '2024-01-29', description: 'Water bill'}
        ];
        setTimeout(function() {
          deferred.resolve(mockTransactions);
        }, 400);
        return deferred.promise;
      }
    }]);
})();