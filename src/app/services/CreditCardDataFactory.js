(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('CreditCardDataFactory', ['$http', '$q', function($http, $q) {
      var mockCards = [
        {cardId: 'C001', cardNumber: '****1234', cardHolderName: 'John Doe', bankName: 'Chase Bank', creditLimit: 10000, currentBalance: 3500, availableCredit: 6500, outstandingAmount: 3500, lastUpdated: new Date()},
        {cardId: 'C002', cardNumber: '****5678', cardHolderName: 'John Doe', bankName: 'Citibank', creditLimit: 15000, currentBalance: 5000, availableCredit: 10000, outstandingAmount: 5000, lastUpdated: new Date()},
        {cardId: 'C003', cardNumber: '****9012', cardHolderName: 'John Doe', bankName: 'Bank of America', creditLimit: 8000, currentBalance: 2000, availableCredit: 6000, outstandingAmount: 2000, lastUpdated: new Date()}
      ];
      var mockTransactions = [
        {transactionId: 'T001', cardId: 'C001', amount: 150, date: new Date('2024-01-15'), category: 'Food & Dining', description: 'Restaurant'},
        {transactionId: 'T002', cardId: 'C001', amount: 80, date: new Date('2024-01-18'), category: 'Fuel', description: 'Gas Station'},
        {transactionId: 'T003', cardId: 'C002', amount: 500, date: new Date('2024-01-20'), category: 'Shopping', description: 'Electronics Store'},
        {transactionId: 'T004', cardId: 'C002', amount: 200, date: new Date('2024-01-22'), category: 'Travel', description: 'Flight Booking'},
        {transactionId: 'T005', cardId: 'C003', amount: 50, date: new Date('2024-01-25'), category: 'Entertainment', description: 'Movie Tickets'},
        {transactionId: 'T006', cardId: 'C001', amount: 120, date: new Date('2024-01-28'), category: 'Utilities', description: 'Electric Bill'},
        {transactionId: 'T007', cardId: 'C002', amount: 300, date: new Date('2024-01-30'), category: 'Healthcare', description: 'Medical Checkup'},
        {transactionId: 'T008', cardId: 'C003', amount: 250, date: new Date('2024-02-02'), category: 'Education', description: 'Online Course'},
        {transactionId: 'T009', cardId: 'C001', amount: 75, date: new Date('2024-02-05'), category: 'Miscellaneous', description: 'Gift Shop'}
      ];
      return {
        fetchCards: function() {
          var deferred = $q.defer();
          setTimeout(function() {
            deferred.resolve(angular.copy(mockCards));
          }, 300);
          return deferred.promise;
        },
        fetchTransactions: function(month) {
          var deferred = $q.defer();
          setTimeout(function() {
            var filtered = mockTransactions;
            if (month) {
              var currentMonth = new Date().getMonth();
              filtered = mockTransactions.filter(function(t) {
                return new Date(t.date).getMonth() === currentMonth;
              });
            }
            deferred.resolve(angular.copy(filtered));
          }, 300);
          return deferred.promise;
        }
      };
    }]);
})();