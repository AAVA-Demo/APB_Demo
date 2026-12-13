(function() {
  'use strict';
  angular.module('creditCard.analytics')
    .service('TransactionService', ['$http', '$q', 'API_CONFIG', TransactionService]);
  function TransactionService($http, $q, API_CONFIG) {
    var self = this;
    self.getTransactions = function(period) {
      var deferred = $q.defer();
      $http.get(API_CONFIG.baseUrl + '/transactions?period=' + period, {timeout: API_CONFIG.timeout})
        .then(function(response) {
          deferred.resolve(response.data || mockTransactions(period));
        })
        .catch(function(error) {
          deferred.resolve(mockTransactions(period));
        });
      return deferred.promise;
    };
    function mockTransactions(period) {
      var categories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
      var merchants = ['Restaurant ABC', 'Gas Station XYZ', 'Shopping Mall', 'Airlines Inc', 'Movie Theater', 'Electric Company', 'Hospital', 'University', 'Other'];
      var transactions = [];
      var monthsToGenerate = period === '1M' ? 1 : period === '3M' ? 3 : period === '6M' ? 6 : 12;
      for (var m = 0; m < monthsToGenerate; m++) {
        var txCount = Math.floor(Math.random() * 20) + 10;
        for (var i = 0; i < txCount; i++) {
          var catIndex = Math.floor(Math.random() * categories.length);
          var date = new Date();
          date.setMonth(date.getMonth() - m);
          date.setDate(Math.floor(Math.random() * 28) + 1);
          transactions.push({
            transactionId: 't' + m + '_' + i,
            cardId: String(Math.floor(Math.random() * 4) + 1),
            amount: Math.floor(Math.random() * 5000) + 100,
            currency: 'INR',
            merchantName: merchants[catIndex],
            category: categories[catIndex],
            transactionDate: date,
            description: 'Transaction at ' + merchants[catIndex]
          });
        }
      }
      return transactions;
    }
  }
})();