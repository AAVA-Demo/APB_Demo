(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('TransactionApiFactory', ['$http', '$q', 'API_CONFIG', function($http, $q, API_CONFIG) {
      const baseUrl = API_CONFIG.baseUrl + API_CONFIG.endpoints.transactions;
      return {
        fetchTransactions: function(cardId) {
          const mockTransactions = [
            {transactionId: 'T001', cardId: 'CC001', amount: 1200, merchantName: 'Restaurant ABC', merchantCode: '5812', category: 'Food & Dining', transactionDate: new Date('2024-01-15')},
            {transactionId: 'T002', cardId: 'CC001', amount: 3000, merchantName: 'Gas Station XYZ', merchantCode: '5541', category: 'Fuel', transactionDate: new Date('2024-01-18')},
            {transactionId: 'T003', cardId: 'CC002', amount: 8000, merchantName: 'Shopping Mall', merchantCode: '5311', category: 'Shopping', transactionDate: new Date('2024-01-20')},
            {transactionId: 'T004', cardId: 'CC001', amount: 15000, merchantName: 'Airline Booking', merchantCode: '4511', category: 'Travel', transactionDate: new Date('2024-01-22')},
            {transactionId: 'T005', cardId: 'CC003', amount: 2500, merchantName: 'Movie Theater', merchantCode: '7832', category: 'Entertainment', transactionDate: new Date('2024-01-25')},
            {transactionId: 'T006', cardId: 'CC002', amount: 1800, merchantName: 'Electric Bill', merchantCode: '4900', category: 'Utilities', transactionDate: new Date('2024-01-28')},
            {transactionId: 'T007', cardId: 'CC003', amount: 5000, merchantName: 'Hospital', merchantCode: '8011', category: 'Healthcare', transactionDate: new Date('2024-02-01')},
            {transactionId: 'T008', cardId: 'CC001', amount: 12000, merchantName: 'University', merchantCode: '8220', category: 'Education', transactionDate: new Date('2024-02-05')},
            {transactionId: 'T009', cardId: 'CC002', amount: 500, merchantName: 'Misc Store', merchantCode: '9999', category: 'Miscellaneous', transactionDate: new Date('2024-02-08')}
          ];
          if (cardId) {
            return $q.resolve(mockTransactions.filter(function(t) { return t.cardId === cardId; }));
          }
          return $q.resolve(mockTransactions);
        }
      };
    }]);
})();