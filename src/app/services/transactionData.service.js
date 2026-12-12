(function() {
  'use strict';
  angular.module('creditCardApp').service('TransactionDataService', ['$http', function($http) {
    this.getCurrentMonthTransactions = function() {
      return $http.get('/api/transactions/current-month').then(res => res.data).catch(() => [
        {transactionId: '1', cardId: 'c1', amount: 1500, transactionDate: new Date()},
        {transactionId: '2', cardId: 'c2', amount: 2300, transactionDate: new Date()}
      ]);
    };
  }]);
})();