(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('TransactionDataService', ['$http', '$q', 'AuthService', function($http, $q, AuthService) {
      var self = this;
      
      self.getTransactions = function(userId, dateRange) {
        var deferred = $q.defer();
        var mockTransactions = [
          {transactionId: 't1', cardId: 'card1', amount: 125.50, category: 'Food & Dining', merchant: 'Restaurant ABC', transactionDate: '2024-01-15T10:30:00Z', description: 'Dinner'},
          {transactionId: 't2', cardId: 'card1', amount: 65.00, category: 'Fuel', merchant: 'Gas Station XYZ', transactionDate: '2024-01-18T08:15:00Z', description: 'Fuel'},
          {transactionId: 't3', cardId: 'card1', amount: 450.00, category: 'Shopping', merchant: 'Mall Store', transactionDate: '2024-01-20T14:00:00Z', description: 'Clothing'},
          {transactionId: 't4', cardId: 'card2', amount: 1200.00, category: 'Travel', merchant: 'Airline', transactionDate: '2024-01-10T06:00:00Z', description: 'Flight Ticket'},
          {transactionId: 't5', cardId: 'card2', amount: 85.75, category: 'Entertainment', merchant: 'Cinema', transactionDate: '2024-01-22T19:00:00Z', description: 'Movie'},
          {transactionId: 't6', cardId: 'card2', amount: 150.00, category: 'Utilities', merchant: 'Electric Company', transactionDate: '2024-01-05T00:00:00Z', description: 'Electricity Bill'},
          {transactionId: 't7', cardId: 'card3', amount: 300.00, category: 'Healthcare', merchant: 'Hospital', transactionDate: '2024-01-12T11:00:00Z', description: 'Consultation'},
          {transactionId: 't8', cardId: 'card3', amount: 500.00, category: 'Education', merchant: 'Online Course', transactionDate: '2024-01-25T09:00:00Z', description: 'Course Fee'},
          {transactionId: 't9', cardId: 'card1', amount: 45.00, category: 'Miscellaneous', merchant: 'General Store', transactionDate: '2024-01-28T16:30:00Z', description: 'Misc Items'},
          {transactionId: 't10', cardId: 'card2', amount: 200.00, category: 'Food & Dining', merchant: 'Cafe', transactionDate: '2024-02-02T12:00:00Z', description: 'Lunch'},
          {transactionId: 't11', cardId: 'card1', amount: 75.00, category: 'Fuel', merchant: 'Gas Station', transactionDate: '2024-02-05T07:45:00Z', description: 'Fuel'},
          {transactionId: 't12', cardId: 'card3', amount: 350.00, category: 'Shopping', merchant: 'Electronics Store', transactionDate: '2024-02-08T15:00:00Z', description: 'Gadget'},
          {transactionId: 't13', cardId: 'card2', amount: 180.00, category: 'Food & Dining', merchant: 'Restaurant XYZ', transactionDate: '2024-02-10T18:30:00Z', description: 'Dinner'},
          {transactionId: 't14', cardId: 'card1', amount: 95.00, category: 'Entertainment', merchant: 'Concert Hall', transactionDate: '2024-02-12T20:00:00Z', description: 'Concert'},
          {transactionId: 't15', cardId: 'card3', amount: 120.00, category: 'Utilities', merchant: 'Water Company', transactionDate: '2024-02-15T00:00:00Z', description: 'Water Bill'}
        ];
        setTimeout(function() {
          deferred.resolve(mockTransactions);
        }, 350);
        return deferred.promise;
      };
    }]);
})();