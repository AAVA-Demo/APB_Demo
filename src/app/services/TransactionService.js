(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('TransactionService', TransactionService);
  TransactionService.$inject = ['$http', '$q'];
  function TransactionService($http, $q) {
    var cache = {};
    var service = {
      getTransactions: getTransactions
    };
    return service;
    function getTransactions(startDate, endDate) {
      var cacheKey = startDate + '_' + endDate;
      if (cache[cacheKey]) {
        return $q.resolve(cache[cacheKey]);
      }
      var deferred = $q.defer();
      var url = '/api/transactions?from=' + startDate + '&to=' + endDate;
      $http.get(url)
        .then(function(response) {
          cache[cacheKey] = response.data;
          deferred.resolve(response.data);
        })
        .catch(function() {
          var mockTransactions = generateMockTransactions();
          cache[cacheKey] = mockTransactions;
          deferred.resolve(mockTransactions);
        });
      return deferred.promise;
    }
    function generateMockTransactions() {
      var categories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
      var merchants = ['Restaurant ABC', 'Gas Station XYZ', 'Mall Store', 'Airline Booking', 'Cinema Hall', 'Electric Bill', 'Hospital', 'University Fee', 'Online Purchase'];
      var transactions = [];
      for (var i = 0; i < 12; i++) {
        var month = new Date();
        month.setMonth(month.getMonth() - i);
        for (var j = 0; j < 20; j++) {
          var catIndex = Math.floor(Math.random() * categories.length);
          transactions.push({
            transactionId: 'txn-' + i + '-' + j,
            cardId: 'card-00' + (Math.floor(Math.random() * 3) + 1),
            amount: Math.floor(Math.random() * 5000) + 100,
            category: categories[catIndex],
            merchantName: merchants[catIndex],
            transactionDate: new Date(month.getFullYear(), month.getMonth(), Math.floor(Math.random() * 28) + 1),
            description: 'Transaction at ' + merchants[catIndex]
          });
        }
      }
      return transactions;
    }
  }
})();