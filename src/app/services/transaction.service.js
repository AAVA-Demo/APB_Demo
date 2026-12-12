(function() {
  'use strict';
  angular.module('creditCardApp').service('TransactionService', ['$http', function($http) {
    this.getMonthlyTransactions = function() {
      return $http.get('/api/transactions', {params: {month: 'current'}}).then(function(response) {
        return response.data;
      }).catch(function() {
        return [{transactionId: '1', cardId: 'c1', amount: 1500, date: new Date(), category: 'Food & Dining'},
                {transactionId: '2', cardId: 'c2', amount: 2300, date: new Date(), category: 'Shopping'}];
      });
    };
  }]);
})();