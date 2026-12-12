(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('TransactionDataFactory', ['$http', 'API_ENDPOINTS', 'AuthService', function($http, API_ENDPOINTS, AuthService) {
      const factory = {};
      factory.fetchMonthlyTransactions = function() {
        return $http.get(API_ENDPOINTS.transactionsMonthly, {
          headers: { 'Authorization': 'Bearer ' + AuthService.getToken() }
        }).then(function(response) {
          return response.data;
        }).catch(function() {
          return { currentMonth: 'Jan 2024', totalSpend: 38500, transactionCount: 45 };
        });
      };
      factory.fetchTransactions = function(filterParams) {
        return $http.get(API_ENDPOINTS.transactions, {
          headers: { 'Authorization': 'Bearer ' + AuthService.getToken() },
          params: filterParams
        }).then(function(response) {
          return response.data;
        }).catch(function() {
          return [
            { transactionId: 'T001', cardId: 'C001', amount: 1200, category: 'Food & Dining', merchant: 'Restaurant ABC', transactionDate: '2024-01-15T12:30:00Z', description: 'Lunch' },
            { transactionId: 'T002', cardId: 'C001', amount: 3500, category: 'Fuel', merchant: 'Gas Station XYZ', transactionDate: '2024-01-16T08:00:00Z', description: 'Fuel' },
            { transactionId: 'T003', cardId: 'C002', amount: 8500, category: 'Shopping', merchant: 'Mall Store', transactionDate: '2024-01-17T14:00:00Z', description: 'Clothing' },
            { transactionId: 'T004', cardId: 'C002', amount: 15000, category: 'Travel', merchant: 'Airlines', transactionDate: '2024-01-18T06:00:00Z', description: 'Flight Ticket' },
            { transactionId: 'T005', cardId: 'C003', amount: 2500, category: 'Entertainment', merchant: 'Cinema', transactionDate: '2024-01-19T18:00:00Z', description: 'Movie' },
            { transactionId: 'T006', cardId: 'C003', amount: 1800, category: 'Utilities', merchant: 'Electric Company', transactionDate: '2024-01-20T10:00:00Z', description: 'Electricity Bill' },
            { transactionId: 'T007', cardId: 'C001', amount: 4500, category: 'Healthcare', merchant: 'Hospital', transactionDate: '2024-01-21T11:00:00Z', description: 'Medical' },
            { transactionId: 'T008', cardId: 'C002', amount: 6000, category: 'Education', merchant: 'Online Course', transactionDate: '2024-01-22T15:00:00Z', description: 'Course Fee' },
            { transactionId: 'T009', cardId: 'C003', amount: 500, category: 'Miscellaneous', merchant: 'General Store', transactionDate: '2024-01-23T09:00:00Z', description: 'Misc' }
          ];
        });
      };
      return factory;
    }]);
})();