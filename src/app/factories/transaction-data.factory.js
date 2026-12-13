(function() {
  'use strict';
  angular.module('creditCardApp').factory('TransactionDataFactory', ['$http', '$q', function($http, $q) {
    var factory = {};
    factory.fetchTransactions = function() {
      return $http.get('/api/transactions').then(function(response) {
        return response.data;
      }).catch(function() {
        return factory.getMockTransactions();
      });
    };
    factory.getMockTransactions = function() {
      return [
        { transactionId: 'T001', cardId: 'C001', amount: 125.50, date: new Date('2024-01-15'), merchant: 'Restaurant ABC', description: 'Dinner' },
        { transactionId: 'T002', cardId: 'C001', amount: 60.00, date: new Date('2024-01-16'), merchant: 'Shell Gas Station', description: 'Fuel' },
        { transactionId: 'T003', cardId: 'C002', amount: 450.00, date: new Date('2024-01-17'), merchant: 'Amazon', description: 'Electronics' },
        { transactionId: 'T004', cardId: 'C001', amount: 89.99, date: new Date('2024-01-18'), merchant: 'Netflix', description: 'Subscription' },
        { transactionId: 'T005', cardId: 'C003', amount: 1200.00, date: new Date('2024-01-19'), merchant: 'Airline Booking', description: 'Flight tickets' },
        { transactionId: 'T006', cardId: 'C002', amount: 75.30, date: new Date('2024-01-20'), merchant: 'Electric Company', description: 'Bill payment' },
        { transactionId: 'T007', cardId: 'C001', amount: 320.00, date: new Date('2024-01-21'), merchant: 'Medical Clinic', description: 'Checkup' },
        { transactionId: 'T008', cardId: 'C003', amount: 500.00, date: new Date('2024-01-22'), merchant: 'University', description: 'Course fee' },
        { transactionId: 'T009', cardId: 'C002', amount: 200.00, date: new Date('2024-01-23'), merchant: 'Shopping Mall', description: 'Clothing' },
        { transactionId: 'T010', cardId: 'C001', amount: 45.00, date: new Date('2024-01-24'), merchant: 'Coffee Shop', description: 'Coffee' }
      ];
    };
    return factory;
  }]);
})();