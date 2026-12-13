(function() {
  'use strict';
  angular.module('creditCardApp').service('AnalyticsApiService', ['$http', '$q', 'AuthFactory', function($http, $q, AuthFactory) {
    var self = this;
    self.fetchTransactions = function(dateRange) {
      var deferred = $q.defer();
      var mockTransactions = [
        {transactionId: 'T001', cardId: 'C001', amount: 450, category: 'Food & Dining', merchantName: 'Restaurant ABC', transactionDate: new Date('2024-12-01'), description: 'Dinner', status: 'Completed'},
        {transactionId: 'T002', cardId: 'C001', amount: 120, category: 'Fuel', merchantName: 'Gas Station XYZ', transactionDate: new Date('2024-12-02'), description: 'Fuel', status: 'Completed'},
        {transactionId: 'T003', cardId: 'C002', amount: 2500, category: 'Shopping', merchantName: 'Electronics Store', transactionDate: new Date('2024-12-03'), description: 'Laptop', status: 'Completed'},
        {transactionId: 'T004', cardId: 'C001', amount: 800, category: 'Travel', merchantName: 'Airline', transactionDate: new Date('2024-12-04'), description: 'Flight Ticket', status: 'Completed'},
        {transactionId: 'T005', cardId: 'C003', amount: 350, category: 'Entertainment', merchantName: 'Cinema', transactionDate: new Date('2024-12-05'), description: 'Movie Tickets', status: 'Completed'},
        {transactionId: 'T006', cardId: 'C002', amount: 200, category: 'Utilities', merchantName: 'Electric Company', transactionDate: new Date('2024-12-06'), description: 'Electricity Bill', status: 'Completed'},
        {transactionId: 'T007', cardId: 'C001', amount: 150, category: 'Healthcare', merchantName: 'Pharmacy', transactionDate: new Date('2024-12-07'), description: 'Medicines', status: 'Completed'},
        {transactionId: 'T008', cardId: 'C003', amount: 500, category: 'Education', merchantName: 'Online Course', transactionDate: new Date('2024-12-08'), description: 'Course Fee', status: 'Completed'},
        {transactionId: 'T009', cardId: 'C002', amount: 75, category: 'Miscellaneous', merchantName: 'General Store', transactionDate: new Date('2024-12-09'), description: 'Misc Items', status: 'Completed'},
        {transactionId: 'T010', cardId: 'C001', amount: 600, category: 'Food & Dining', merchantName: 'Restaurant DEF', transactionDate: new Date('2024-12-10'), description: 'Lunch', status: 'Completed'}
      ];
      setTimeout(function() {
        deferred.resolve(mockTransactions);
      }, 200);
      return deferred.promise;
    };
  }]);
})();