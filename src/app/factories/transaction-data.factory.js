(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('TransactionDataFactory', ['$http', '$q', 'API_CONFIG', function($http, $q, API_CONFIG) {
      var mockMonthlyData = {
        currentMonth: 4500,
        transactions: [
          {date: '2024-01-15', amount: 150, category: 'Food & Dining', cardId: 'CC001'},
          {date: '2024-01-20', amount: 80, category: 'Fuel', cardId: 'CC001'},
          {date: '2024-01-22', amount: 200, category: 'Shopping', cardId: 'CC002'}
        ]
      };
      var mockCategorizedData = [
        {month: '2024-01', category: 'Food & Dining', amount: 850, transactionCount: 12, cardId: 'CC001'},
        {month: '2024-01', category: 'Fuel', amount: 320, transactionCount: 8, cardId: 'CC001'},
        {month: '2024-01', category: 'Shopping', amount: 1200, transactionCount: 6, cardId: 'CC002'},
        {month: '2024-01', category: 'Travel', amount: 450, transactionCount: 2, cardId: 'CC003'},
        {month: '2024-01', category: 'Entertainment', amount: 280, transactionCount: 4, cardId: 'CC001'},
        {month: '2024-01', category: 'Utilities', amount: 180, transactionCount: 3, cardId: 'CC002'},
        {month: '2024-01', category: 'Healthcare', amount: 220, transactionCount: 2, cardId: 'CC003'},
        {month: '2024-01', category: 'Education', amount: 500, transactionCount: 1, cardId: 'CC002'},
        {month: '2024-01', category: 'Miscellaneous', amount: 500, transactionCount: 7, cardId: 'CC001'},
        {month: '2023-12', category: 'Food & Dining', amount: 920, transactionCount: 14, cardId: 'CC001'},
        {month: '2023-12', category: 'Fuel', amount: 340, transactionCount: 9, cardId: 'CC001'},
        {month: '2023-12', category: 'Shopping', amount: 1100, transactionCount: 5, cardId: 'CC002'},
        {month: '2023-11', category: 'Food & Dining', amount: 780, transactionCount: 11, cardId: 'CC001'},
        {month: '2023-11', category: 'Travel', amount: 1200, transactionCount: 3, cardId: 'CC003'}
      ];
      return {
        getMonthlyTransactions: function() {
          var deferred = $q.defer();
          setTimeout(function() {
            deferred.resolve({data: mockMonthlyData});
          }, 250);
          return deferred.promise;
        },
        getCategorizedTransactions: function(dateRange) {
          var deferred = $q.defer();
          setTimeout(function() {
            deferred.resolve({data: mockCategorizedData});
          }, 500);
          return deferred.promise;
        }
      };
    }]);
})();