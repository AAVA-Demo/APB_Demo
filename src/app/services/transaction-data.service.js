(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('TransactionDataService', ['$http', '$q', 'API_CONFIG', function($http, $q, API_CONFIG) {
      var mockTransactions = [
        {transactionId: 'T001', cardId: 'C001', amount: 1200, category: 'Food & Dining', merchant: 'Restaurant ABC', transactionDate: new Date('2024-01-15'), description: 'Dinner'},
        {transactionId: 'T002', cardId: 'C001', amount: 3500, category: 'Shopping', merchant: 'Mall XYZ', transactionDate: new Date('2024-01-18'), description: 'Clothing'},
        {transactionId: 'T003', cardId: 'C002', amount: 2000, category: 'Fuel', merchant: 'Gas Station', transactionDate: new Date('2024-01-20'), description: 'Fuel'},
        {transactionId: 'T004', cardId: 'C001', amount: 15000, category: 'Travel', merchant: 'Airline', transactionDate: new Date('2024-01-25'), description: 'Flight tickets'},
        {transactionId: 'T005', cardId: 'C003', amount: 5000, category: 'Entertainment', merchant: 'Cinema', transactionDate: new Date('2024-01-28'), description: 'Movie tickets'},
        {transactionId: 'T006', cardId: 'C002', amount: 1500, category: 'Utilities', merchant: 'Electric Company', transactionDate: new Date('2024-02-05'), description: 'Electricity bill'},
        {transactionId: 'T007', cardId: 'C001', amount: 3000, category: 'Healthcare', merchant: 'Hospital', transactionDate: new Date('2024-02-10'), description: 'Medical checkup'},
        {transactionId: 'T008', cardId: 'C003', amount: 8000, category: 'Education', merchant: 'University', transactionDate: new Date('2024-02-15'), description: 'Course fee'},
        {transactionId: 'T009', cardId: 'C002', amount: 2500, category: 'Miscellaneous', merchant: 'Store', transactionDate: new Date('2024-02-20'), description: 'General purchase'},
        {transactionId: 'T010', cardId: 'C001', amount: 1800, category: 'Food & Dining', merchant: 'Cafe', transactionDate: new Date('2024-03-05'), description: 'Coffee'},
        {transactionId: 'T011', cardId: 'C002', amount: 4500, category: 'Shopping', merchant: 'Electronics Store', transactionDate: new Date('2024-03-10'), description: 'Gadgets'},
        {transactionId: 'T012', cardId: 'C003', amount: 1200, category: 'Fuel', merchant: 'Gas Station', transactionDate: new Date('2024-03-15'), description: 'Fuel'}
      ];
      return {
        fetchTransactions: function(startDate, endDate) {
          var deferred = $q.defer();
          setTimeout(function() {
            var filtered = mockTransactions;
            if (startDate && endDate) {
              filtered = mockTransactions.filter(function(t) {
                return t.transactionDate >= new Date(startDate) && t.transactionDate <= new Date(endDate);
              });
            }
            deferred.resolve(filtered);
          }, 500);
          return deferred.promise;
        }
      };
    }]);
})();