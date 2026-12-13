(function() {
  'use strict';
  angular.module('creditCard.dashboard')
    .service('TransactionService', ['$http', '$q', 'API_CONFIG', TransactionService]);
  function TransactionService($http, $q, API_CONFIG) {
    var self = this;
    self.getCurrentMonthTransactions = function() {
      var deferred = $q.defer();
      $http.get(API_CONFIG.baseUrl + '/transactions?period=current_month', {timeout: API_CONFIG.timeout})
        .then(function(response) {
          deferred.resolve(response.data || mockTransactions());
        })
        .catch(function(error) {
          deferred.resolve(mockTransactions());
        });
      return deferred.promise;
    };
    function mockTransactions() {
      return [
        {transactionId: 't1', cardId: '1', amount: 2500, merchantName: 'Restaurant ABC', category: 'Food & Dining', transactionDate: new Date()},
        {transactionId: 't2', cardId: '2', amount: 1500, merchantName: 'Gas Station XYZ', category: 'Fuel', transactionDate: new Date()},
        {transactionId: 't3', cardId: '3', amount: 8000, merchantName: 'Shopping Mall', category: 'Shopping', transactionDate: new Date()}
      ];
    }
  }
})();