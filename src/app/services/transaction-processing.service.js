(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('TransactionProcessingService', ['$http', '$q', 'API_CONFIG', TransactionProcessingService]);
  function TransactionProcessingService($http, $q, API_CONFIG) {
    var self = this;
    self.fetchMonthlyTransactions = function() {
      var deferred = $q.defer();
      var currentMonth = new Date().toISOString().slice(0, 7);
      $http.get(API_CONFIG.baseUrl + API_CONFIG.endpoints.monthlyTransactions, {
        params: { month: currentMonth },
        timeout: API_CONFIG.timeout
      }).then(function(response) {
        deferred.resolve(response.data || self._getMockMonthlyTransactions());
      }, function(error) {
        deferred.resolve(self._getMockMonthlyTransactions());
      });
      return deferred.promise;
    };
    self._getMockMonthlyTransactions = function() {
      return [
        { transactionId: 'T1', cardId: 'C1', amount: 1250, category: 'Food & Dining', transactionDate: new Date(), merchantName: 'Restaurant ABC' },
        { transactionId: 'T2', cardId: 'C2', amount: 850, category: 'Fuel', transactionDate: new Date(), merchantName: 'Gas Station XYZ' },
        { transactionId: 'T3', cardId: 'C1', amount: 2300, category: 'Shopping', transactionDate: new Date(), merchantName: 'Mall Store' },
        { transactionId: 'T4', cardId: 'C3', amount: 450, category: 'Entertainment', transactionDate: new Date(), merchantName: 'Cinema' }
      ];
    };
  }
})();