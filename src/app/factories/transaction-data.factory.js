(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('TransactionDataFactory', ['$http', '$q', 'API_CONFIG', TransactionDataFactory]);
  function TransactionDataFactory($http, $q, API_CONFIG) {
    var factory = {};
    factory.fetchTransactions = function() {
      var deferred = $q.defer();
      $http.get(API_CONFIG.baseUrl + API_CONFIG.endpoints.transactions, {
        timeout: API_CONFIG.timeout
      }).then(function(response) {
        deferred.resolve(response.data || factory._getMockTransactions());
      }, function(error) {
        deferred.resolve(factory._getMockTransactions());
      });
      return deferred.promise;
    };
    factory._getMockTransactions = function() {
      var categories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
      var transactions = [];
      var baseDate = new Date();
      for (var i = 0; i < 100; i++) {
        var monthOffset = Math.floor(i / 20);
        var txDate = new Date(baseDate);
        txDate.setMonth(txDate.getMonth() - monthOffset);
        txDate.setDate(Math.floor(Math.random() * 28) + 1);
        transactions.push({
          transactionId: 'TXN' + (i + 1),
          cardId: 'C' + (Math.floor(Math.random() * 5) + 1),
          amount: Math.floor(Math.random() * 5000) + 100,
          category: categories[Math.floor(Math.random() * categories.length)],
          transactionDate: txDate,
          merchantName: 'Merchant ' + (i + 1),
          description: 'Transaction ' + (i + 1)
        });
      }
      return transactions;
    };
    return factory;
  }
})();