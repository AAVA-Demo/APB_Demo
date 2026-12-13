(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('transactionDataFactory', ['$http', '$q', 'API_ENDPOINTS', function($http, $q, API_ENDPOINTS) {
      var factory = {};
      var mockTransactions = [
        {transactionId: 'T001', cardId: 'CC001', amount: 2500, merchantName: 'Pizza Hut', category: '', transactionDate: new Date('2024-01-15'), description: 'Dinner', transactionType: 'Debit'},
        {transactionId: 'T002', cardId: 'CC001', amount: 3000, merchantName: 'Amazon', category: '', transactionDate: new Date('2024-01-20'), description: 'Shopping', transactionType: 'Debit'},
        {transactionId: 'T003', cardId: 'CC001', amount: 4000, merchantName: 'Shell Gas', category: '', transactionDate: new Date('2024-01-25'), description: 'Fuel', transactionType: 'Debit'},
        {transactionId: 'T004', cardId: 'CC002', amount: 5000, merchantName: 'Uber', category: '', transactionDate: new Date('2024-01-10'), description: 'Travel', transactionType: 'Debit'},
        {transactionId: 'T005', cardId: 'CC002', amount: 4000, merchantName: 'Walmart', category: '', transactionDate: new Date('2024-01-18'), description: 'Shopping', transactionType: 'Debit'},
        {transactionId: 'T006', cardId: 'CC003', amount: 8000, merchantName: 'Airline Booking', category: '', transactionDate: new Date('2024-01-12'), description: 'Flight', transactionType: 'Debit'},
        {transactionId: 'T007', cardId: 'CC003', amount: 6000, merchantName: 'Netflix', category: '', transactionDate: new Date('2024-01-24'), description: 'Subscription', transactionType: 'Debit'},
        {transactionId: 'T008', cardId: 'CC001', amount: 2000, merchantName: 'Starbucks', category: '', transactionDate: new Date('2023-12-15'), description: 'Coffee', transactionType: 'Debit'},
        {transactionId: 'T009', cardId: 'CC002', amount: 3500, merchantName: 'Target', category: '', transactionDate: new Date('2023-12-20'), description: 'Shopping', transactionType: 'Debit'},
        {transactionId: 'T010', cardId: 'CC003', amount: 7000, merchantName: 'Hotel Booking', category: '', transactionDate: new Date('2023-11-10'), description: 'Travel', transactionType: 'Debit'}
      ];
      factory.fetchTransactions = function(dateRange) {
        return $q.resolve(mockTransactions);
      };
      return factory;
    }]);
})();