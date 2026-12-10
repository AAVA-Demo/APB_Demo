(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('TransactionApiFactory', ['$http', '$q', 'AuthService', function($http, $q, AuthService) {
      const API_BASE = '/api';
      const factory = {};
      factory.fetchTransactions = function(params) {
        const deferred = $q.defer();
        $http({
          method: 'GET',
          url: API_BASE + '/transactions',
          params: params,
          headers: { 'Authorization': 'Bearer ' + AuthService.getToken() }
        }).then(function(response) {
          deferred.resolve(response.data);
        }, function(error) {
          console.error('Error fetching transactions:', error);
          deferred.resolve(getMockTransactions());
        });
        return deferred.promise;
      };
      function getMockTransactions() {
        const categories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
        const transactions = [];
        const months = ['2024-01', '2024-02', '2024-03', '2024-04', '2024-05', '2024-06', '2024-07', '2024-08', '2024-09', '2024-10', '2024-11', '2024-12'];
        for (let i = 0; i < 150; i++) {
          const month = months[Math.floor(Math.random() * months.length)];
          transactions.push({
            transactionId: 'TXN' + (1000 + i),
            cardId: 'CC00' + (Math.floor(Math.random() * 3) + 1),
            amount: Math.floor(Math.random() * 5000) + 100,
            category: categories[Math.floor(Math.random() * categories.length)],
            merchantName: 'Merchant ' + i,
            transactionDate: new Date(month + '-' + (Math.floor(Math.random() * 28) + 1)),
            description: 'Transaction ' + i
          });
        }
        return transactions;
      }
      return factory;
    }]);
})();