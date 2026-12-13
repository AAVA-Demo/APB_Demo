(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('TransactionService', ['$http', '$q', 'API_ENDPOINTS', function($http, $q, API_ENDPOINTS) {
      var self = this;
      self.getTransactions = function(userId, dateRange) {
        var deferred = $q.defer();
        var mockTransactions = [
          {transactionId: 'txn1', cardId: 'card1', merchantName: 'Restaurant ABC', amount: 45.50, currency: 'USD', category: 'Food & Dining', transactionDate: new Date('2024-01-15'), description: 'Dinner', status: 'Posted'},
          {transactionId: 'txn2', cardId: 'card1', merchantName: 'Gas Station', amount: 60.00, currency: 'USD', category: 'Fuel', transactionDate: new Date('2024-01-16'), description: 'Fuel', status: 'Posted'},
          {transactionId: 'txn3', cardId: 'card2', merchantName: 'Online Store', amount: 120.75, currency: 'USD', category: 'Shopping', transactionDate: new Date('2024-01-17'), description: 'Electronics', status: 'Posted'},
          {transactionId: 'txn4', cardId: 'card1', merchantName: 'Airline', amount: 350.00, currency: 'USD', category: 'Travel', transactionDate: new Date('2024-01-18'), description: 'Flight Ticket', status: 'Posted'},
          {transactionId: 'txn5', cardId: 'card3', merchantName: 'Movie Theater', amount: 25.00, currency: 'USD', category: 'Entertainment', transactionDate: new Date('2024-01-19'), description: 'Movie Tickets', status: 'Posted'},
          {transactionId: 'txn6', cardId: 'card2', merchantName: 'Utility Company', amount: 85.50, currency: 'USD', category: 'Utilities', transactionDate: new Date('2024-01-20'), description: 'Electric Bill', status: 'Posted'},
          {transactionId: 'txn7', cardId: 'card1', merchantName: 'Pharmacy', amount: 35.25, currency: 'USD', category: 'Healthcare', transactionDate: new Date('2024-01-21'), description: 'Medicine', status: 'Posted'},
          {transactionId: 'txn8', cardId: 'card3', merchantName: 'Bookstore', amount: 55.00, currency: 'USD', category: 'Education', transactionDate: new Date('2024-01-22'), description: 'Books', status: 'Posted'},
          {transactionId: 'txn9', cardId: 'card2', merchantName: 'Misc Store', amount: 15.00, currency: 'USD', category: 'Miscellaneous', transactionDate: new Date('2024-01-23'), description: 'Other', status: 'Posted'},
          {transactionId: 'txn10', cardId: 'card1', merchantName: 'Restaurant XYZ', amount: 75.00, currency: 'USD', category: 'Food & Dining', transactionDate: new Date('2024-02-01'), description: 'Lunch', status: 'Posted'},
          {transactionId: 'txn11', cardId: 'card2', merchantName: 'Gas Station', amount: 55.00, currency: 'USD', category: 'Fuel', transactionDate: new Date('2024-02-05'), description: 'Fuel', status: 'Posted'},
          {transactionId: 'txn12', cardId: 'card3', merchantName: 'Shopping Mall', amount: 200.00, currency: 'USD', category: 'Shopping', transactionDate: new Date('2024-02-10'), description: 'Clothing', status: 'Posted'},
          {transactionId: 'txn13', cardId: 'card1', merchantName: 'Hotel', amount: 450.00, currency: 'USD', category: 'Travel', transactionDate: new Date('2024-02-15'), description: 'Hotel Stay', status: 'Posted'},
          {transactionId: 'txn14', cardId: 'card2', merchantName: 'Concert Venue', amount: 95.00, currency: 'USD', category: 'Entertainment', transactionDate: new Date('2024-02-20'), description: 'Concert Tickets', status: 'Posted'},
          {transactionId: 'txn15', cardId: 'card3', merchantName: 'Internet Provider', amount: 70.00, currency: 'USD', category: 'Utilities', transactionDate: new Date('2024-02-25'), description: 'Internet Bill', status: 'Posted'},
          {transactionId: 'txn16', cardId: 'card1', merchantName: 'Clinic', amount: 120.00, currency: 'USD', category: 'Healthcare', transactionDate: new Date('2024-03-01'), description: 'Checkup', status: 'Posted'},
          {transactionId: 'txn17', cardId: 'card2', merchantName: 'University', amount: 500.00, currency: 'USD', category: 'Education', transactionDate: new Date('2024-03-05'), description: 'Course Fee', status: 'Posted'},
          {transactionId: 'txn18', cardId: 'card3', merchantName: 'Gift Shop', amount: 30.00, currency: 'USD', category: 'Miscellaneous', transactionDate: new Date('2024-03-10'), description: 'Gift', status: 'Posted'}
        ];
        deferred.resolve(mockTransactions);
        return deferred.promise;
      };
    }]);
})();