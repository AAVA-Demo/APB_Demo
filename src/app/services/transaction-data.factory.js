(function() {
  'use strict';
  angular.module('creditCardApp').factory('TransactionDataFactory', ['$http', '$q', function($http, $q) {
    const API_BASE = '/api';

    function fetchTransactions() {
      return $http.get(API_BASE + '/transactions').then(response => {
        return response.data;
      }).catch(() => {
        return getMockTransactions();
      });
    }

    function getMockTransactions() {
      return [
        { transactionId: 'T001', cardId: 'C001', amount: 1500, date: new Date('2024-01-15'), merchant: 'Restaurant ABC', category: '' },
        { transactionId: 'T002', cardId: 'C001', amount: 3000, date: new Date('2024-01-18'), merchant: 'Gas Station XYZ', category: '' },
        { transactionId: 'T003', cardId: 'C001', amount: 5000, date: new Date('2024-01-20'), merchant: 'Shopping Mall', category: '' },
        { transactionId: 'T004', cardId: 'C002', amount: 8000, date: new Date('2024-01-22'), merchant: 'Flight Booking', category: '' },
        { transactionId: 'T005', cardId: 'C002', amount: 2000, date: new Date('2024-01-25'), merchant: 'Movie Theater', category: '' },
        { transactionId: 'T006', cardId: 'C003', amount: 1200, date: new Date('2024-02-01'), merchant: 'Electricity Bill', category: '' },
        { transactionId: 'T007', cardId: 'C003', amount: 4500, date: new Date('2024-02-05'), merchant: 'Hospital', category: '' },
        { transactionId: 'T008', cardId: 'C001', amount: 2500, date: new Date('2024-02-10'), merchant: 'Online Course', category: '' },
        { transactionId: 'T009', cardId: 'C002', amount: 3500, date: new Date('2024-02-12'), merchant: 'Grocery Store', category: '' },
        { transactionId: 'T010', cardId: 'C003', amount: 6000, date: new Date('2024-02-15'), merchant: 'Hotel Booking', category: '' },
        { transactionId: 'T011', cardId: 'C001', amount: 1800, date: new Date('2024-03-01'), merchant: 'Cafe', category: '' },
        { transactionId: 'T012', cardId: 'C002', amount: 7000, date: new Date('2024-03-05'), merchant: 'Electronics Store', category: '' },
        { transactionId: 'T013', cardId: 'C003', amount: 2200, date: new Date('2024-03-10'), merchant: 'Fuel Station', category: '' },
        { transactionId: 'T014', cardId: 'C001', amount: 4000, date: new Date('2024-03-15'), merchant: 'Concert Tickets', category: '' },
        { transactionId: 'T015', cardId: 'C002', amount: 1500, date: new Date('2024-03-20'), merchant: 'Pharmacy', category: '' }
      ];
    }

    return {
      fetchTransactions: fetchTransactions
    };
  }]);
})();